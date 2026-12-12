import { EnemyDef, ItemDef } from "./types";
import { CONFIG } from "./config";

/**
 * All items. Nothing here is ever described to the player: he finds out
 * what an item does by using it. Sprite numbers are Kenney Tiny Dungeon tiles.
 */
export const ITEMS: ItemDef[] = [
  // Weapons: picking one up replaces the current weapon.
  { id: "dagger", kind: "weapon", sprite: 103, name: "Dagger", weaponAttack: 1 },
  { id: "sword", kind: "weapon", sprite: 104, name: "Sword", weaponAttack: 2 },
  { id: "axe", kind: "weapon", sprite: 118, name: "Axe", weaponAttack: 3 },
  { id: "hammer", kind: "weapon", sprite: 117, name: "Hammer", weaponAttack: 4 },
  { id: "flame", kind: "weapon", sprite: 107, name: "Flame sword", weaponAttack: 5 },
  // Artifacts: permanent, some are bad.
  { id: "ring", kind: "artifact", sprite: 101, name: "Ring", mods: { attack: 1 } },
  { id: "charm", kind: "artifact", sprite: 102, name: "Charm", mods: { defense: 1 } },
  { id: "chest", kind: "artifact", sprite: 89, name: "Chest", mods: { maxHealth: 3 } },
  { id: "mimic", kind: "artifact", sprite: 92, name: "Mimic", mods: { defense: -1 } },
  { id: "tablet", kind: "artifact", sprite: 65, name: "Tablet", mods: { attack: -1 } },
  // Potions: temporary.
  { id: "rage", kind: "potion", sprite: 115, name: "Red potion", mods: { attack: 3 }, turns: 6 },
  { id: "guard", kind: "potion", sprite: 116, name: "Blue potion", mods: { defense: 3 }, turns: 6 },
  { id: "weak", kind: "potion", sprite: 114, name: "Green potion", mods: { attack: -2 }, turns: 6 },
  { id: "fog", kind: "potion", sprite: 113, name: "Grey potion", mods: { defense: -2 }, turns: 6 },
];

export const HERO_SPRITE = 96;

export function itemById(id: string): ItemDef {
  const found = ITEMS.find((item) => item.id === id);
  if (found === undefined) {
    throw new Error("Unknown item " + id);
  }
  return found;
}

export function enemyDefById(id: string): EnemyDef {
  const found = CONFIG.enemies.find((enemy) => enemy.id === id);
  if (found === undefined) {
    throw new Error("Unknown enemy " + id);
  }
  return found;
}
