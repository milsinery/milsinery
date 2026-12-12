import { soundsForEvents } from "./cues";

test("one turn maps to short, de-duplicated sounds", () => {
  const sounds = soundsForEvents([
    { type: "step", from: { x: 0, y: 0 }, to: { x: 1, y: 0 } },
    { type: "heroHit", enemyId: 1, enemyType: "slime", pos: { x: 2, y: 0 }, killed: false },
    { type: "heroHit", enemyId: 2, enemyType: "slime", pos: { x: 1, y: 1 }, killed: false },
    { type: "heroHurt", enemyId: 3 },
  ]);
  expect(sounds).toEqual(["step", "hit", "hurt"]);
});

test("a kill sounds like death, a wait is silent", () => {
  expect(soundsForEvents([{ type: "wait" }])).toEqual([]);
  expect(
    soundsForEvents([{ type: "heroHit", enemyId: 1, enemyType: "slime", pos: { x: 0, y: 0 }, killed: true }])
  ).toEqual(["death"]);
});
