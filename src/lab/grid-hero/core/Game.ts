import { CONFIG } from "./config";
import { enemyDefById, itemById, ITEMS } from "./content";
import {
  Dir,
  Enemy,
  GameEvent,
  GameState,
  HeroStats,
  ItemKind,
  Mods,
  Outcome,
  Pos,
  RandomSource,
} from "./types";

export const DIRS: Record<Dir, Pos> = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

export interface GameOptions {
  random?: RandomSource;
  cols?: number;
  rows?: number;
}

function samePos(a: Pos, b: Pos): boolean {
  return a.x === b.x && a.y === b.y;
}

function manhattan(a: Pos, b: Pos): number {
  return Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
}

function damageOf(attack: number, defense: number): number {
  return Math.max(CONFIG.minDamage, attack - defense);
}

/**
 * Turn-based rules. No React, no DOM, no audio.
 * Board cells are (x, y) with (0, 0) top-left. Cells just outside the board
 * (x = -1, x = cols, y = -1, y = rows) are where enemies appear and enter from.
 */
export class Game {
  state: GameState;
  private readonly random: RandomSource;
  private readonly cols: number;
  private readonly rows: number;
  private nextEnemyId: number;

  constructor(options: GameOptions = {}) {
    this.random = options.random !== undefined ? options.random : Math.random;
    this.cols = options.cols !== undefined ? options.cols : CONFIG.cols;
    this.rows = options.rows !== undefined ? options.rows : CONFIG.rows;
    this.nextEnemyId = 1;
    this.state = this.freshState();
    this.placeStartItems();
  }

  restart(): void {
    this.nextEnemyId = 1;
    this.state = this.freshState();
    this.placeStartItems();
  }

  // ---- queries ----

  inBoard(pos: Pos): boolean {
    return pos.x >= 0 && pos.y >= 0 && pos.x < this.cols && pos.y < this.rows;
  }

  stats(): HeroStats {
    const hero = this.state.hero;
    let attack: number = CONFIG.hero.attack;
    let defense: number = CONFIG.hero.defense;
    let maxHealth: number = CONFIG.hero.health;
    if (hero.weapon !== null) {
      attack += itemById(hero.weapon).weaponAttack || 0;
    }
    const mods: Mods[] = [];
    hero.artifacts.forEach((id) => {
      const m = itemById(id).mods;
      if (m !== undefined) {
        mods.push(m);
      }
    });
    hero.buffs.forEach((buff) => mods.push(buff.mods));
    mods.forEach((m) => {
      attack += m.attack || 0;
      defense += m.defense || 0;
      maxHealth += m.maxHealth || 0;
    });
    return { health: hero.health, maxHealth, attack, defense };
  }

  enemyAt(pos: Pos): Enemy | undefined {
    return this.state.enemies.find((enemy) => samePos(enemy.pos, pos));
  }

  itemAt(pos: Pos): number {
    return this.state.items.findIndex((item) => samePos(item.pos, pos));
  }

  isAdjacentToHero(pos: Pos): boolean {
    return manhattan(pos, this.state.hero.pos) === 1;
  }

  // ---- actions ----

  /** Move one cell. Walking into an enemy keeps the hero in place (he still hits). */
  move(dir: Dir): Outcome {
    if (this.state.over) {
      return { accepted: false, events: [] };
    }
    const from = this.state.hero.pos;
    const to = { x: from.x + DIRS[dir].x, y: from.y + DIRS[dir].y };
    if (!this.inBoard(to)) {
      return { accepted: false, events: [{ type: "blocked" }] };
    }
    const events: GameEvent[] = [];
    if (this.enemyAt(to) === undefined) {
      this.state.hero.pos = to;
      events.push({ type: "step", from, to });
      this.pickUpAt(to, events);
    } else {
      events.push({ type: "wait" });
    }
    this.resolveTurn(events);
    return { accepted: true, events };
  }

  /** Move to an adjacent cell given by position. Anything else is rejected. */
  moveTo(target: Pos): Outcome {
    const hero = this.state.hero.pos;
    const dx = target.x - hero.x;
    const dy = target.y - hero.y;
    if (Math.abs(dx) + Math.abs(dy) !== 1) {
      return { accepted: false, events: [] };
    }
    const dir: Dir = dx === 1 ? "right" : dx === -1 ? "left" : dy === 1 ? "down" : "up";
    return this.move(dir);
  }

  /** Skip the move. The hero still hits adjacent enemies. */
  wait(): Outcome {
    if (this.state.over) {
      return { accepted: false, events: [] };
    }
    const events: GameEvent[] = [{ type: "wait" }];
    this.resolveTurn(events);
    return { accepted: true, events };
  }

  // ---- turn ----

  private resolveTurn(events: GameEvent[]): void {
    this.heroAttacks(events);
    this.enemiesAct(events);
    if (this.state.hero.health <= 0) {
      this.state.over = true;
      events.push({ type: "gameOver", turn: this.state.turn, kills: this.state.kills });
      return;
    }
    this.maybeSpawn(events);
    this.tickBuffs(events);
    this.state.turn += 1;
  }

  /** The one attack type: every enemy next to the hero is hit once. */
  private heroAttacks(events: GameEvent[]): void {
    const hero = this.state.hero;
    const attack = this.stats().attack;
    const survivors: Enemy[] = [];
    const fallen: Pos[] = [];
    this.state.enemies.forEach((enemy) => {
      if (manhattan(enemy.pos, hero.pos) !== 1) {
        survivors.push(enemy);
        return;
      }
      enemy.health -= damageOf(attack, enemyDefById(enemy.type).defense);
      const killed = enemy.health <= 0;
      events.push({
        type: "heroHit",
        enemyId: enemy.id,
        enemyType: enemy.type,
        pos: enemy.pos,
        killed,
      });
      if (killed) {
        this.state.kills += 1;
        fallen.push(enemy.pos);
      } else {
        survivors.push(enemy);
      }
    });
    this.state.enemies = survivors;
    // Drops are placed once the dead are off the board, so the item lands on the enemy's own cell.
    fallen.forEach((pos) => this.maybeDrop(pos, events));
  }

  private enemiesAct(events: GameEvent[]): void {
    const hero = this.state.hero;
    for (const enemy of this.state.enemies) {
      const def = enemyDefById(enemy.type);
      if (manhattan(enemy.pos, hero.pos) === 1) {
        hero.health -= damageOf(def.attack, this.stats().defense);
        events.push({ type: "heroHurt", enemyId: enemy.id });
        if (hero.health <= 0) {
          return;
        }
        continue;
      }
      this.stepEnemy(enemy);
    }
  }

  private stepEnemy(enemy: Enemy): void {
    const hero = this.state.hero.pos;
    const candidates: Pos[] = [];
    if (!this.inBoard(enemy.pos)) {
      // Still outside the board: the only way is inward.
      const inward = {
        x: Math.min(this.cols - 1, Math.max(0, enemy.pos.x)),
        y: Math.min(this.rows - 1, Math.max(0, enemy.pos.y)),
      };
      candidates.push(inward);
    } else {
      const dx = hero.x - enemy.pos.x;
      const dy = hero.y - enemy.pos.y;
      const stepX = { x: enemy.pos.x + Math.sign(dx), y: enemy.pos.y };
      const stepY = { x: enemy.pos.x, y: enemy.pos.y + Math.sign(dy) };
      const xFirst = Math.abs(dx) > Math.abs(dy) || (Math.abs(dx) === Math.abs(dy) && this.random() < 0.5);
      const order = xFirst ? [stepX, stepY] : [stepY, stepX];
      order.forEach((cand) => {
        if (!samePos(cand, enemy.pos)) {
          candidates.push(cand);
        }
      });
    }
    for (const cand of candidates) {
      if (samePos(cand, hero) || this.enemyAt(cand) !== undefined) {
        continue;
      }
      enemy.pos = cand;
      return;
    }
  }

  private maybeSpawn(events: GameEvent[]): void {
    const cfg = CONFIG.spawn;
    const turn = this.state.turn;
    const every = Math.max(cfg.minEvery, cfg.every - Math.floor(turn / cfg.speedupEvery));
    if ((turn - 1) % every !== 0 || this.state.enemies.length >= cfg.maxEnemies) {
      return;
    }
    const slots: Pos[] = [];
    for (let x = 0; x < this.cols; x++) {
      slots.push({ x, y: -1 }, { x, y: this.rows });
    }
    for (let y = 0; y < this.rows; y++) {
      slots.push({ x: -1, y }, { x: this.cols, y });
    }
    const free = slots.filter((slot) => this.enemyAt(slot) === undefined);
    if (free.length === 0) {
      return;
    }
    const pos = free[Math.floor(this.random() * free.length)];
    const pool = CONFIG.enemies.filter((def) => def.fromTurn <= turn);
    const total = pool.reduce((sum, def) => sum + def.weight, 0);
    let roll = this.random() * total;
    let chosen = pool[0];
    for (const def of pool) {
      roll -= def.weight;
      if (roll < 0) {
        chosen = def;
        break;
      }
    }
    const enemy: Enemy = { id: this.nextEnemyId++, type: chosen.id, pos, health: chosen.health };
    this.state.enemies.push(enemy);
    events.push({ type: "spawn", enemyId: enemy.id, pos });
  }

  private tickBuffs(events: GameEvent[]): void {
    const hero = this.state.hero;
    const kept = hero.buffs.filter((buff) => {
      if (buff.fresh) {
        buff.fresh = false;
        return true;
      }
      buff.turnsLeft -= 1;
      if (buff.turnsLeft <= 0) {
        events.push({ type: "buffEnded", itemId: buff.itemId });
        return false;
      }
      return true;
    });
    hero.buffs = kept;
    // Max health can drop when a buff ends; never keep health above the cap.
    const stats = this.stats();
    if (hero.health > stats.maxHealth) {
      hero.health = stats.maxHealth;
    }
  }

  // ---- items ----

  private pickUpAt(pos: Pos, events: GameEvent[]): void {
    const index = this.itemAt(pos);
    if (index < 0) {
      return;
    }
    const field = this.state.items.splice(index, 1)[0];
    const item = itemById(field.itemId);
    const hero = this.state.hero;
    if (item.kind === "weapon") {
      hero.weapon = item.id; // replaces the old one, which is lost
    } else if (item.kind === "artifact") {
      hero.artifacts.push(item.id);
      const heal = (item.mods && item.mods.maxHealth) || 0;
      if (heal > 0) {
        hero.health += heal; // a bigger max health comes filled
      }
    } else {
      hero.buffs.push({
        itemId: item.id,
        mods: item.mods || {},
        turnsLeft: item.turns || 0,
        fresh: true,
      });
    }
    events.push({ type: "pickup", itemId: item.id, kind: item.kind, pos });
  }

  private randomItemId(kind: ItemKind): string {
    const pool = ITEMS.filter((item) => item.kind === kind);
    return pool[Math.floor(this.random() * pool.length)].id;
  }

  private pickKind(): ItemKind {
    const w = CONFIG.dropWeights;
    const roll = this.random() * (w.weapon + w.artifact + w.potion);
    if (roll < w.weapon) {
      return "weapon";
    }
    return roll < w.weapon + w.artifact ? "artifact" : "potion";
  }

  private isFreeFloor(pos: Pos): boolean {
    return (
      this.inBoard(pos) &&
      this.itemAt(pos) < 0 &&
      this.enemyAt(pos) === undefined &&
      !samePos(pos, this.state.hero.pos)
    );
  }

  private maybeDrop(at: Pos, events: GameEvent[]): void {
    if (this.random() >= CONFIG.dropChance) {
      return;
    }
    const spots = [at, ...(Object.keys(DIRS) as Dir[]).map((d) => ({ x: at.x + DIRS[d].x, y: at.y + DIRS[d].y }))];
    const spot = spots.find((pos) => this.isFreeFloor(pos));
    if (spot === undefined) {
      return;
    }
    const itemId = this.randomItemId(this.pickKind());
    this.state.items.push({ itemId, pos: spot });
    events.push({ type: "drop", itemId, pos: spot });
  }

  private placeStartItems(): void {
    const kinds: ItemKind[] = [];
    (Object.keys(CONFIG.startItems) as ItemKind[]).forEach((kind) => {
      for (let i = 0; i < CONFIG.startItems[kind]; i++) {
        kinds.push(kind);
      }
    });
    kinds.forEach((kind) => {
      const spots: Pos[] = [];
      for (let y = 0; y < this.rows; y++) {
        for (let x = 0; x < this.cols; x++) {
          const pos = { x, y };
          if (this.isFreeFloor(pos) && manhattan(pos, this.state.hero.pos) > 1) {
            spots.push(pos);
          }
        }
      }
      const spot = spots[Math.floor(this.random() * spots.length)];
      this.state.items.push({ itemId: this.randomItemId(kind), pos: spot });
    });
  }

  private freshState(): GameState {
    return {
      cols: this.cols,
      rows: this.rows,
      turn: 1,
      kills: 0,
      over: false,
      hero: {
        pos: { x: Math.floor(this.cols / 2), y: Math.floor(this.rows / 2) },
        health: CONFIG.hero.health,
        weapon: null,
        artifacts: [],
        buffs: [],
      },
      enemies: [],
      items: [],
    };
  }
}
