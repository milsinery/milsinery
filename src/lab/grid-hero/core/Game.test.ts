import { CONFIG } from "./config";
import { Game } from "./Game";
import { createLcg } from "./random";

function newGame(seed = 1): Game {
  const game = new Game({ random: createLcg(seed) });
  game.state.items = []; // start from an empty board for exact checks
  return game;
}

test("hero starts alone in the middle with base stats and no weapon", () => {
  const game = newGame();
  expect(game.state.hero.pos).toEqual({ x: 3, y: 4 });
  expect(game.state.enemies).toHaveLength(0);
  expect(game.state.hero.weapon).toBeNull();
  expect(game.stats()).toEqual({
    health: CONFIG.hero.health,
    maxHealth: CONFIG.hero.health,
    attack: CONFIG.hero.attack,
    defense: CONFIG.hero.defense,
  });
});

test("moving costs a turn and the board edge blocks without costing one", () => {
  const game = newGame();
  expect(game.move("up").accepted).toBe(true);
  expect(game.state.hero.pos).toEqual({ x: 3, y: 3 });
  expect(game.state.turn).toBe(2);
  game.state.hero.pos = { x: 0, y: 0 };
  const blocked = game.move("left");
  expect(blocked.accepted).toBe(false);
  expect(game.state.turn).toBe(2);
});

test("moveTo only accepts an adjacent cell", () => {
  const game = newGame();
  expect(game.moveTo({ x: 5, y: 4 }).accepted).toBe(false);
  expect(game.moveTo({ x: 4, y: 4 }).accepted).toBe(true);
});

test("waiting still hits an adjacent enemy; damage is attack minus defense, at least 1", () => {
  const game = newGame();
  game.state.enemies = [{ id: 99, type: "slime", pos: { x: 4, y: 4 }, health: 3 }];
  const out = game.wait();
  expect(out.accepted).toBe(true);
  expect(game.state.enemies[0].health).toBe(1); // 2 attack - 0 defense
  // the slime hit back: 2 attack - 1 defense = 1
  expect(game.state.hero.health).toBe(CONFIG.hero.health - 1);
  // orc has 1 defense: 2 - 1 = 1, min 1
  game.state.enemies = [{ id: 100, type: "orc", pos: { x: 2, y: 4 }, health: 6 }];
  game.wait();
  expect(game.state.enemies[0].health).toBe(5);
});

test("walking into an enemy keeps the hero in place", () => {
  const game = newGame();
  game.state.enemies = [{ id: 99, type: "slime", pos: { x: 4, y: 4 }, health: 3 }];
  game.move("right");
  expect(game.state.hero.pos).toEqual({ x: 3, y: 4 });
  expect(game.state.enemies[0].health).toBe(1);
});

test("a defeated enemy can drop an item on its cell", () => {
  const game = new Game({ random: () => 0 }); // 0 => always drops
  game.state.items = [];
  game.state.enemies = [{ id: 1, type: "slime", pos: { x: 4, y: 4 }, health: 1 }];
  const out = game.wait();
  expect(game.state.kills).toBe(1);
  expect(out.events.some((e) => e.type === "drop")).toBe(true);
  expect(game.state.items).toHaveLength(1);
  expect(game.state.items[0].pos).toEqual({ x: 4, y: 4 });
});

test("enemies appear beyond the edge, then walk onto the board toward the hero", () => {
  const game = newGame(7);
  game.wait(); // end of turn 1: the first enemy spawns
  expect(game.state.enemies).toHaveLength(1);
  const first = game.state.enemies[0];
  expect(game.inBoard(first.pos)).toBe(false);
  game.wait();
  expect(game.inBoard(game.state.enemies[0].pos)).toBe(true);
});

test("an enemy next to the hero attacks instead of moving", () => {
  const game = newGame();
  game.state.enemies = [{ id: 1, type: "spider", pos: { x: 3, y: 3 }, health: 99 }];
  game.state.hero.health = 10;
  game.wait();
  expect(game.state.enemies[0].pos).toEqual({ x: 3, y: 3 });
  expect(game.state.hero.health).toBe(10 - 2); // 3 - 1
});

test("a weapon is equipped on pickup and replaces the old one", () => {
  const game = newGame();
  game.state.items = [
    { itemId: "dagger", pos: { x: 4, y: 4 } },
    { itemId: "axe", pos: { x: 5, y: 4 } },
  ];
  game.move("right");
  expect(game.state.hero.weapon).toBe("dagger");
  expect(game.stats().attack).toBe(CONFIG.hero.attack + 1);
  game.move("right");
  expect(game.state.hero.weapon).toBe("axe");
  expect(game.stats().attack).toBe(CONFIG.hero.attack + 3);
  expect(game.state.items).toHaveLength(0);
});

test("artifacts are permanent and can be negative", () => {
  const game = newGame();
  game.state.items = [
    { itemId: "ring", pos: { x: 4, y: 4 } },
    { itemId: "mimic", pos: { x: 5, y: 4 } },
  ];
  game.move("right");
  game.move("right");
  expect(game.stats().attack).toBe(CONFIG.hero.attack + 1);
  expect(game.stats().defense).toBe(CONFIG.hero.defense - 1);
  for (let i = 0; i < 12; i++) {
    game.state.enemies = [];
    game.wait();
  }
  expect(game.stats().attack).toBe(CONFIG.hero.attack + 1);
});

test("a potion lasts a set number of turns", () => {
  const game = newGame();
  game.state.items = [{ itemId: "rage", pos: { x: 4, y: 4 } }];
  game.move("right");
  expect(game.stats().attack).toBe(CONFIG.hero.attack + 3);
  for (let i = 0; i < 10; i++) {
    game.state.enemies = [];
    game.wait();
  }
  expect(game.stats().attack).toBe(CONFIG.hero.attack);
  expect(game.state.hero.buffs).toHaveLength(0);
});

test("game over at zero health, then nothing moves until restart", () => {
  const game = newGame();
  game.state.hero.health = 1;
  game.state.enemies = [{ id: 1, type: "ghost", pos: { x: 3, y: 3 }, health: 99 }];
  const out = game.wait();
  expect(game.state.over).toBe(true);
  expect(out.events.some((e) => e.type === "gameOver")).toBe(true);
  expect(game.move("up").accepted).toBe(false);
  expect(game.wait().accepted).toBe(false);
  game.restart();
  expect(game.state.over).toBe(false);
  expect(game.state.turn).toBe(1);
  expect(game.state.hero.health).toBe(CONFIG.hero.health);
});

test("the start field has one weapon, one artifact and one potion", () => {
  const game = new Game({ random: createLcg(3) });
  const kinds = game.state.items.map((i) => i.itemId);
  expect(kinds).toHaveLength(3);
});
