import { RandomSource } from "./types";

/** Small seeded generator (LCG) so tests can be deterministic. */
export function createLcg(seed: number): RandomSource {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}
