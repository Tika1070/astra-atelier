# Find the moment each hit lands

[Français · SKILL.md](SKILL.md) · Answer in the language of the request.

Start with what the player saw. At the end of the turn, can they say who acted, how many times, who they hit and what changed for their next decision? Find the first point where their account differs from the intended action.

## Examine three parts of the turn

1. **Decision.** From the same starting state, compare a basic action, its boosted version and, if the rules allow it, waiting for an ally. Record the cost, the risk of waiting, how much guard remains and who will be ready next. Keep undiscovered weaknesses hidden from the player.
2. **Resolution.** Count accepted commands, resources spent and outcomes per target. A single update can legitimately contain two outcomes. A two-wave area attack against three targets produces six outcomes over two distinct beats. Use the action definition or choreography to identify the waves.
3. **Presentation.** On a common timeline, mark each visible contact, the start of recoil, the appearance of each damage number and any change in guard. Compare the first action of the fight with a repeat near the end. Play it with sound, then again on mute.

If you suspect a double trigger, trace the physical input through to the accepted command before counting damage numbers. Look for a shared action ID and check how much the game charged. If the command count is unknown, keep both explanations open.

## Measure what the evidence supports

Video lets you time visible events. Report the frame rate and the uncertainty of your measurements. For variable frame rates, use individual frame timestamps. A button can reappear while input is still locked. Find the first new command the game accepts and distinguish any delay required by the rules from time spent waiting for an animation.

For timestamps recorded in milliseconds on a single clock, follow the [trace format](README.md#format) and run [impacts.mjs](scripts/impacts.mjs). Choose a tolerance that fits this case. If you have no measurements, describe how to capture them and leave the diagnosis open.

## Choose the smallest fix

- If the calculation is correct, tie each damage number to its visible hit. Never apply damage again just to animate a second strike. Test an enemy disappearing between hits, a guard break and an interrupted attack.
- If two choices change the game state in different ways but look the same, improve the cost preview and the target’s reaction before proposing a balance change.
- Check for overlapping elements at actual size on the smallest supported screen. Keep reactions readable with reduced motion enabled. Cancel pending effects when the scene changes.

Report the first discrepancy, the evidence, the proposed change and a test that could disprove your diagnosis. Distinguish simulated results, engine logs, video observations and player impressions.
