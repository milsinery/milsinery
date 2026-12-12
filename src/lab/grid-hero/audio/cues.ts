import { GameEvent } from "../core";

export type SoundKind = "step" | "hit" | "hurt" | "pickup" | "death" | "over" | "heartbeat";

/** Map a core event to a procedural sound (null = silent). */
export function soundForEvent(event: GameEvent): SoundKind | null {
  switch (event.type) {
    case "step":
      return "step";
    case "pickup":
      return "pickup";
    case "heroHit":
      return event.killed ? "death" : "hit";
    case "heroHurt":
      return "hurt";
    case "gameOver":
      return "over";
    default:
      return null;
  }
}

/** Sounds for one turn: duplicates collapse and the list is capped, in event order. */
export function soundsForEvents(events: GameEvent[]): SoundKind[] {
  const out: SoundKind[] = [];
  events.forEach((event) => {
    const kind = soundForEvent(event);
    if (kind !== null && out.indexOf(kind) < 0) {
      out.push(kind);
    }
  });
  return out.slice(0, 5);
}
