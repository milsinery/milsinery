import { floorTileFor, FLOOR_PLAIN, FLOOR_SPECKLED, tileOrigin } from "./sprites";

test("tile index maps to the tilemap grid", () => {
  expect(tileOrigin(96)).toEqual({ col: 0, row: 8 });
  expect(tileOrigin(131)).toEqual({ col: 11, row: 10 });
});

test("floor variation is stable and uses only floor tiles", () => {
  const allowed = [FLOOR_PLAIN, ...FLOOR_SPECKLED];
  for (let y = 0; y < 9; y++) {
    for (let x = 0; x < 7; x++) {
      const tile = floorTileFor(x, y);
      expect(allowed).toContain(tile);
      expect(floorTileFor(x, y)).toBe(tile);
    }
  }
});
