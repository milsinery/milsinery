import { EnemyDef } from "./types";

/** Every tuned number. All values are placeholders Vladimir can change. */
export const CONFIG = {
  cols: 7,
  rows: 9,
  hero: { health: 10, defense: 1, attack: 2 },
  /** Damage = attacker attack minus defender defense, but never below this. */
  minDamage: 1,
  /** Chance that a defeated enemy drops an item. */
  dropChance: 0.45,
  /** Relative weights of what a drop is. */
  dropWeights: { weapon: 25, artifact: 30, potion: 45 },
  /** Items lying on the field at the start. */
  startItems: { weapon: 1, artifact: 1, potion: 1 },
  spawn: {
    /** One enemy appears beyond an edge every N turns... */
    every: 3,
    /** ...and N shrinks by one every this many turns, down to minEvery. */
    speedupEvery: 20,
    minEvery: 2,
    maxEnemies: 6,
  },
  enemies: [
    { id: "slime", sprite: 108, health: 3, attack: 2, defense: 0, fromTurn: 0, weight: 5 },
    { id: "spider", sprite: 122, health: 4, attack: 3, defense: 0, fromTurn: 10, weight: 3 },
    { id: "orc", sprite: 109, health: 6, attack: 3, defense: 1, fromTurn: 20, weight: 3 },
    { id: "ghost", sprite: 121, health: 5, attack: 4, defense: 1, fromTurn: 35, weight: 2 },
  ] as EnemyDef[],
};
