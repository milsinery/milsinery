import {
  CSSProperties,
  PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { GameAudio } from "../audio/GameAudio";
import { soundsForEvents } from "../audio/cues";
import { Dir, enemyDefById, Game, HERO_SPRITE, itemById, Outcome, Pos } from "../core";
import {
  floorTileFor,
  OUTSIDE_COLOR,
  TILE,
  TILEMAP_COLS,
  TILEMAP_ROWS,
  TILEMAP_URL,
  tileOrigin,
} from "./sprites";
import "./grid-hero.css";

/** Movement past this distance is a swipe. At or under it, the gesture is a tap. */
const SWIPE_PX = 24;
/** Below this share of max health the hero turns red and the screen edge pulses. */
const HURT_LEVEL_1 = 0.6;
const HURT_LEVEL_2 = 0.3;
const GHOST_MS = 420;

interface Ghost {
  id: number;
  sprite: number;
  pos: Pos;
}

interface Pending {
  pointerId: number;
  startX: number;
  startY: number;
}

function Sprite(props: { index: number; cell: number; className?: string }) {
  const { col, row } = tileOrigin(props.index);
  const style: CSSProperties = {
    width: props.cell,
    height: props.cell,
    backgroundImage: "url(" + TILEMAP_URL + ")",
    backgroundSize: TILEMAP_COLS * props.cell + "px " + TILEMAP_ROWS * props.cell + "px",
    backgroundPosition: -col * props.cell + "px " + -row * props.cell + "px",
  };
  return <div className={"gh-sprite" + (props.className ? " " + props.className : "")} style={style} />;
}

function place(pos: Pos, cell: number): CSSProperties {
  return {
    width: cell,
    height: cell,
    transform: "translate(" + (pos.x + 1) * cell + "px, " + (pos.y + 1) * cell + "px)",
  };
}

export default function GridHeroPage() {
  const gameRef = useRef<Game | null>(null);
  if (gameRef.current === null) {
    gameRef.current = new Game();
  }
  const game = gameRef.current;
  const audioRef = useRef<GameAudio | null>(null);
  if (audioRef.current === null) {
    audioRef.current = new GameAudio();
  }
  const audio = audioRef.current;

  const [, setVersion] = useState(0);
  const [cell, setCell] = useState(40);
  const [muted, setMuted] = useState(false);
  const [hint, setHint] = useState(true);
  const [hurtTick, setHurtTick] = useState(0);
  const [flash, setFlash] = useState<Record<number, number>>({});
  const [ghosts, setGhosts] = useState<Ghost[]>([]);
  const [hover, setHover] = useState<Pos | null>(null);
  const [pressed, setPressed] = useState<Pos | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const boardRef = useRef<HTMLDivElement | null>(null);
  const floorRef = useRef<HTMLCanvasElement | null>(null);
  const pendingRef = useRef<Pending | null>(null);
  const ghostId = useRef(1);

  const { cols, rows } = game.state;

  // ---- page setup: noindex and full-screen viewport while mounted ----
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex";
    meta.setAttribute("data-grid-hero-robots", "true");
    document.head.appendChild(meta);
    const viewport = document.querySelector('meta[name="viewport"]');
    const previous = viewport === null ? null : viewport.getAttribute("content");
    if (viewport !== null) {
      viewport.setAttribute(
        "content",
        "width=device-width, initial-scale=1, viewport-fit=cover, maximum-scale=1"
      );
    }
    return () => {
      document.head.removeChild(meta);
      if (viewport !== null && previous !== null) {
        viewport.setAttribute("content", previous);
      }
    };
  }, []);

  // ---- size the board to the free space (whole cells, so sprites stay crisp) ----
  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (stage === null) {
      return;
    }
    const measure = () => {
      const rect = stage.getBoundingClientRect();
      const fit = Math.floor(Math.min(rect.width / (cols + 2), rect.height / (rows + 2)));
      setCell(Math.max(16, Math.min(72, fit)));
    };
    measure();
    window.addEventListener("resize", measure);
    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(measure);
      observer.observe(stage);
    }
    return () => {
      window.removeEventListener("resize", measure);
      if (observer !== null) {
        observer.disconnect();
      }
    };
  }, [cols, rows]);

  // ---- floor: one small image, scaled up with no seams between tiles ----
  useEffect(() => {
    const canvas = floorRef.current;
    if (canvas === null) {
      return;
    }
    let context: CanvasRenderingContext2D | null = null;
    try {
      context = canvas.getContext("2d");
    } catch (error) {
      void error;
    }
    if (context === null || context === undefined) {
      return;
    }
    const ctx = context;
    const image = new Image();
    image.onload = () => {
      ctx.imageSmoothingEnabled = false;
      ctx.fillStyle = OUTSIDE_COLOR;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const { col, row } = tileOrigin(floorTileFor(x, y));
          ctx.drawImage(image, col * TILE, row * TILE, TILE, TILE, (x + 1) * TILE, (y + 1) * TILE, TILE, TILE);
        }
      }
    };
    image.src = TILEMAP_URL;
  }, [cols, rows]);

  // ---- doing things ----
  const perform = useCallback(
    (outcome: Outcome) => {
      if (!outcome.accepted) {
        return;
      }
      setHint(false);
      const sounds = soundsForEvents(outcome.events);
      sounds.forEach((kind, index) => audio.play(kind, index * 0.07));
      const hit: number[] = [];
      const gone: Ghost[] = [];
      let hurt = false;
      outcome.events.forEach((event) => {
        if (event.type === "heroHurt") {
          hurt = true;
        } else if (event.type === "heroHit") {
          if (event.killed) {
            gone.push({ id: ghostId.current++, sprite: enemyDefById(event.enemyType).sprite, pos: event.pos });
          } else {
            hit.push(event.enemyId);
          }
        }
      });
      if (hurt) {
        setHurtTick((tick) => tick + 1);
        audio.haptic(20);
      }
      if (hit.length > 0) {
        setFlash((prev) => {
          const next = { ...prev };
          hit.forEach((id) => {
            next[id] = (next[id] || 0) + 1;
          });
          return next;
        });
      }
      if (gone.length > 0) {
        setGhosts((prev) => prev.concat(gone));
        window.setTimeout(() => {
          setGhosts((prev) => prev.filter((g) => gone.indexOf(g) < 0));
        }, GHOST_MS);
      }
      const stats = game.stats();
      if (!game.state.over && stats.health / stats.maxHealth <= HURT_LEVEL_2) {
        audio.play("heartbeat", 0.4);
      }
      setVersion((v) => v + 1);
    },
    [audio, game]
  );

  const doMove = useCallback((dir: Dir) => perform(game.move(dir)), [game, perform]);
  const doWait = useCallback(() => perform(game.wait()), [game, perform]);
  const doRestart = useCallback(() => {
    game.restart();
    setGhosts([]);
    setFlash({});
    setHint(true);
    setVersion((v) => v + 1);
  }, [game]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const map: Record<string, Dir> = {
        ArrowUp: "up",
        w: "up",
        ArrowDown: "down",
        s: "down",
        ArrowLeft: "left",
        a: "left",
        ArrowRight: "right",
        d: "right",
      };
      audio.unlock();
      if (event.key in map) {
        event.preventDefault();
        doMove(map[event.key]);
      } else if (event.key === " " || event.key === ".") {
        event.preventDefault();
        if (game.state.over) {
          doRestart();
        } else {
          doWait();
        }
      } else if (event.key === "r" || event.key === "R") {
        if (game.state.over) {
          doRestart();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [audio, doMove, doWait, doRestart, game]);

  // ---- pointer: tap a neighbour = step, tap the hero = wait, swipe = step ----
  const cellAt = (clientX: number, clientY: number): Pos | null => {
    const board = boardRef.current;
    if (board === null) {
      return null;
    }
    const rect = board.getBoundingClientRect();
    const x = Math.floor((clientX - rect.left) / cell) - 1;
    const y = Math.floor((clientY - rect.top) / cell) - 1;
    return game.inBoard({ x, y }) ? { x, y } : null;
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    audio.unlock();
    pendingRef.current = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY };
    setPressed(cellAt(event.clientX, event.clientY));
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") {
      setHover(cellAt(event.clientX, event.clientY));
    }
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const pending = pendingRef.current;
    pendingRef.current = null;
    setPressed(null);
    if (pending === null || pending.pointerId !== event.pointerId || game.state.over) {
      return;
    }
    const dx = event.clientX - pending.startX;
    const dy = event.clientY - pending.startY;
    if (dx * dx + dy * dy >= SWIPE_PX * SWIPE_PX) {
      if (Math.abs(dx) > Math.abs(dy)) {
        doMove(dx > 0 ? "right" : "left");
      } else {
        doMove(dy > 0 ? "down" : "up");
      }
      return;
    }
    const target = cellAt(event.clientX, event.clientY);
    if (target === null) {
      return;
    }
    const heroPos = game.state.hero.pos;
    if (target.x === heroPos.x && target.y === heroPos.y) {
      doWait();
    } else {
      perform(game.moveTo(target));
    }
  };

  const onPointerCancel = () => {
    pendingRef.current = null;
    setPressed(null);
  };

  const toggleMute = () => {
    audio.unlock();
    audio.muted = !audio.muted;
    setMuted(audio.muted);
  };

  // ---- what the hero looks like ----
  const state = game.state;
  const stats = game.stats();
  const ratio = stats.health / stats.maxHealth;
  const hurtClass = ratio <= HURT_LEVEL_2 ? " gh-hero--hurt2" : ratio <= HURT_LEVEL_1 ? " gh-hero--hurt1" : "";
  const aura = state.hero.buffs.length > 0 ? state.hero.buffs[state.hero.buffs.length - 1].itemId : null;
  const highlight = pressed !== null ? pressed : hover;
  const boardStyle: CSSProperties = { width: (cols + 2) * cell, height: (rows + 2) * cell };

  return (
    <div className="gh">
      <div className="gh-top">
        <button type="button" className="gh-icon" aria-label={muted ? "Включить звук" : "Выключить звук"} onClick={toggleMute}>
          {muted ? "🔇" : "🔊"}
        </button>
      </div>

      <div className="gh-stage" ref={stageRef}>
        <div
          className={"gh-board" + (ratio <= HURT_LEVEL_2 && !state.over ? " gh-board--danger" : "")}
          ref={boardRef}
          style={boardStyle}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerCancel}
          onPointerLeave={() => setHover(null)}
          onContextMenu={(event) => event.preventDefault()}
          data-testid="grid-hero-board"
        >
          <canvas
            ref={floorRef}
            className="gh-floor"
            width={(cols + 2) * TILE}
            height={(rows + 2) * TILE}
          />
          {highlight !== null && !state.over ? (
            <div className="gh-highlight" style={place(highlight, cell)} />
          ) : null}

          {state.items.map((item) => (
            <div className="gh-ent gh-ent--item" key={item.pos.x + "," + item.pos.y} style={place(item.pos, cell)}>
              <Sprite index={itemById(item.itemId).sprite} cell={cell} className="gh-item" />
            </div>
          ))}

          {state.enemies.map((enemy) => (
            <div className="gh-ent" key={enemy.id} style={place(enemy.pos, cell)} data-enemy={enemy.type}>
              <Sprite
                index={enemyDefById(enemy.type).sprite}
                cell={cell}
                className={"gh-enemy" + (flash[enemy.id] ? " gh-flash-" + (flash[enemy.id] % 2) : "")}
              />
            </div>
          ))}

          {ghosts.map((ghost) => (
            <div className="gh-ent" key={"g" + ghost.id} style={place(ghost.pos, cell)}>
              <Sprite index={ghost.sprite} cell={cell} className="gh-ghost" />
            </div>
          ))}

          <div className="gh-ent gh-ent--hero" style={place(state.hero.pos, cell)} data-testid="grid-hero-hero">
            {aura !== null ? <div className={"gh-aura gh-aura--" + aura} /> : null}
            <div key={hurtTick} className={"gh-hero-wrap" + (hurtTick > 0 ? " gh-hero-wrap--hurt" : "") + hurtClass}>
              <Sprite index={HERO_SPRITE} cell={cell} />
              {state.hero.weapon !== null ? (
                <div
                  className="gh-weapon"
                  style={{ width: cell * 0.8, height: cell * 0.8, right: -cell * 0.28, top: cell * 0.12 }}
                >
                  <Sprite index={itemById(state.hero.weapon).sprite} cell={cell * 0.8} />
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      <div className="gh-bottom">
        <div className={"gh-hint" + (hint ? "" : " gh-hint--gone")}>
          Тап рядом или свайп: шаг. Тап по фигурке: стоять на месте.
        </div>
        <button type="button" className="gh-wait" onClick={doWait} disabled={state.over}>
          Ждать
        </button>
        {/* Sprites: Kenney "Tiny Dungeon", CC0 (public domain), www.kenney.nl */}
        <div className="gh-credit">Спрайты: Kenney, Tiny Dungeon (CC0)</div>
      </div>

      {state.over ? (
        <div className="gh-over" role="dialog" aria-label="Игра окончена">
          <div className="gh-over-card">
            <div className="gh-over-title">Конец</div>
            <div className="gh-over-turns">Ходов: {state.turn}</div>
            <button type="button" className="gh-restart" onClick={doRestart}>
              Сначала
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
