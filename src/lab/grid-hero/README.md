# Grid hero (replaces the Balance prototype)

Hidden page: `/#/balance` (the route kept its name; `/#/lab/puzzle` still redirects to it). Not in the site navigation. While mounted it sets `noindex` and `viewport-fit=cover`. The old Balance prototype lives on in git history (`src/lab/puzzle`, last seen on master at 4d5bea3).

All on-screen text is Russian. **The game never tells the player what an item does and never shows health, attack or defense.** Feedback is visual and audible only (see "Feedback" below).

## Structure (same split as Balance)

- `core/` turn rules. No React, no DOM, no audio. `config.ts` holds every tuned number, `content.ts` the items (sprite number, effect, no text).
- `view/` React page. Floor is one small canvas scaled up with `image-rendering: pixelated` (no cell borders, no seams). Entities are absolutely positioned sprites.
- `audio/` oscillator sounds: step, hit, hurt, pickup, enemy death, game over, low-health heartbeat.
- `sprites/tilemap.png` is Kenney "Tiny Dungeon" (CC0, https://kenney.nl/assets/tiny-dungeon). Licence copy is in `sprites/`.

## Rules (placeholders are marked)

- Board 7×9. One hero. Turn = player acts, then enemies act.
- Hero starts with health 10, defense 1, attack 2, no weapon. (placeholder numbers)
- Move: tap a neighbouring cell or swipe (arrow keys / WASD on desktop). Stay: tap the hero, the "Ждать" button, or Space. Walking into an enemy also stays in place.
- Attack (one type): at the end of every player turn the hero hits each enemy in the four neighbouring cells once. (placeholder: orthogonal only)
- Damage = attacker attack − defender defense, at least 1. (placeholder)
- Enemies appear one cell beyond a board edge every 3 turns (faster later, max 6), step toward the hero one cell per turn, and attack when next to him. (placeholder)
- A defeated enemy drops an item with 45% chance, on its own cell. (placeholder)
- Items: weapons (replace the current weapon, add to attack), artifacts (permanent, some negative), potions (temporary, 6 turns). Stepping on a cell picks the item up.
- Health 0 = game over screen with "Сначала".

## Feedback without numbers

- Hurt: the hero flashes red and shakes. Below 60% health he is tinted red, below 30% he also throbs, the board edge pulses red and a heartbeat sound plays each turn. (placeholder)
- Hit enemies blink white; defeated ones puff away.
- The weapon is drawn in the hero's hand.
- A potion shows a coloured glow around the hero (red-orange, blue, green, purple for the four potions).
