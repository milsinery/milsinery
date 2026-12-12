import tilemapUrl from "../sprites/tilemap.png";

/**
 * Sprites: Kenney "Tiny Dungeon" (https://kenney.nl/assets/tiny-dungeon),
 * licence CC0 (public domain). Credit: Kenney, www.kenney.nl.
 */
export const TILEMAP_URL: string = tilemapUrl;
export const TILE = 16;
export const TILEMAP_COLS = 12;
export const TILEMAP_ROWS = 11;

export function tileOrigin(index: number): { col: number; row: number } {
  return { col: index % TILEMAP_COLS, row: Math.floor(index / TILEMAP_COLS) };
}

/** Floor tiles: plain sand (48) with a few speckled variants (49-51). */
export const FLOOR_PLAIN = 48;
export const FLOOR_SPECKLED = [49, 50, 51];
export const OUTSIDE_COLOR = "#3f2631";

/** Stable pseudo-random speckle choice per cell, so the floor never changes between renders. */
export function floorTileFor(x: number, y: number): number {
  const h = Math.imul(x * 73856093 + 1, 19349663) ^ Math.imul(y * 83492791 + 7, 2654435761);
  const v = ((h >>> 0) % 1000) / 1000;
  if (v < 0.78) {
    return FLOOR_PLAIN;
  }
  return FLOOR_SPECKLED[Math.floor(((v - 0.78) / 0.22) * FLOOR_SPECKLED.length) % FLOOR_SPECKLED.length];
}
