**English** · [Français](double-frappe.md)

# One tap, two numbers

**Player report** — “I tap the button once and it feels like I’m paying twice.”

Astra asks for two recordings of the same turn. Use the basic attack in the first and its boosted version in the second. Start both runs from the same test save, with the same opponent and camera angle. Before you play, check how much each version should cost and how many hits it should land.

## What Pulse can tell you

A single tap can produce `pointerdown`, `pointerup`, `lostpointercapture` and `click`. Try the [touch probe](../skills/game-touch-qa/) to see it happen. Then check the game log. Note the ID of each accepted command and how much it cost the player.

- If one tap triggered two distinct commands, start with the controls.
- If the game accepted one command and charged twice unexpectedly, check how it applies the cost.
- If the game charged the right amount once, look at the timing of the damage numbers.

## What Tempo can tell you

Run both sample traces from the project root.

```sh
node skills/jrpg-combat-timing/scripts/impacts.mjs skills/jrpg-combat-timing/examples/double.json
node skills/jrpg-combat-timing/scripts/impacts.mjs skills/jrpg-combat-timing/examples/vagues.json
```

In the first trace, both damage numbers pop up at 190 ms. The second hit lands at 420 ms. Its number appears **230 ms early**.

In the second trace, two waves hit two targets each. Playing those four hits one after another would change the rhythm of the attack.

## The call

If the cost checks out, try moving just the second damage number to the moment its hit lands. Replay the attack with the sound off, then try it against a target that disappears on the first hit. The player should be able to point out each hit, and the cost should stay the same.

If the command log is missing, leave the cost question open. A clip of two damage numbers alone can’t tell you how much the player spent.
