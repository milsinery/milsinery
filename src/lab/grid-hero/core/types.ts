export interface Pos {
  x: number;
  y: number;
}

export type Dir = "up" | "down" | "left" | "right";

export type ItemKind = "weapon" | "artifact" | "potion";

/** Stat modifiers. Used by artifacts (permanent) and potions (temporary). */
export interface Mods {
  attack?: number;
  defense?: number;
  maxHealth?: number;
}

export interface ItemDef {
  id: string;
  kind: ItemKind;
  /** Index of the tile in the Kenney Tiny Dungeon tilemap (12 columns). */
  sprite: number;
  /** Debug name only. It is never shown to the player. */
  name: string;
  /** Weapons: how much the weapon adds to attack. */
  weaponAttack?: number;
  /** Artifacts and potions. */
  mods?: Mods;
  /** Potions: how many turns the mods last. */
  turns?: number;
}

export interface EnemyDef {
  id: string;
  sprite: number;
  health: number;
  attack: number;
  defense: number;
  /** The enemy can spawn once this many turns have passed. */
  fromTurn: number;
  weight: number;
}

export interface Enemy {
  id: number;
  type: string;
  pos: Pos;
  health: number;
}

export interface FieldItem {
  itemId: string;
  pos: Pos;
}

export interface Buff {
  itemId: string;
  mods: Mods;
  turnsLeft: number;
  /** Picked up during the current turn: it does not tick yet. */
  fresh: boolean;
}

export interface Hero {
  pos: Pos;
  health: number;
  weapon: string | null;
  artifacts: string[];
  buffs: Buff[];
}

export interface GameState {
  cols: number;
  rows: number;
  /** Number of the turn being played. Starts at 1. */
  turn: number;
  kills: number;
  over: boolean;
  hero: Hero;
  enemies: Enemy[];
  items: FieldItem[];
}

export interface HeroStats {
  health: number;
  maxHealth: number;
  attack: number;
  defense: number;
}

export type GameEvent =
  | { type: "step"; from: Pos; to: Pos }
  | { type: "wait" }
  | { type: "blocked" }
  | { type: "pickup"; itemId: string; kind: ItemKind; pos: Pos }
  | { type: "heroHit"; enemyId: number; enemyType: string; pos: Pos; killed: boolean }
  | { type: "heroHurt"; enemyId: number }
  | { type: "drop"; itemId: string; pos: Pos }
  | { type: "spawn"; enemyId: number; pos: Pos }
  | { type: "buffEnded"; itemId: string }
  | { type: "gameOver"; turn: number; kills: number };

export interface Outcome {
  accepted: boolean;
  events: GameEvent[];
}

export type RandomSource = () => number;
