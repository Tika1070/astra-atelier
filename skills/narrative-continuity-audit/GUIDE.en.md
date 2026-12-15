# Check who knows what and when

[Français · SKILL.md](SKILL.md) · Answer in the language of the request.

## Define the fact under review

Isolate one precise claim. “A ship is missing,” “its name is Cœur d’ambre” and “the disappearance was deliberate” each require separate evidence. Find the intended moment of first suspicion, the point of confirmation and the first choice that depends on the information. Cite the source for that intent. If the intent is unclear, frame a question for the writer and describe the consequences of each interpretation.

## Find the clues and the conditions that reveal them

Look for direct statements, nicknames, paraphrases and relevant translations. For JSON exports, the optional [search script](scripts/motifs.mjs) finds candidate strings. See the [instructions](README.md#search-your-own-data) for usage and limitations.

For each relevant occurrence, trace the text back to the place that presents it. Check the exact condition that makes the field visible, the event that changes that condition and when the screen refreshes. Pay particular attention to titles of locked entries, speaker names, item descriptions, objectives, subtitles and save previews. A silhouette, an icon or a change in music can also give something away.

## Reconstruct the earliest possible reveal

Start from a state a player can reach. Record the build, language, choices and prerequisites needed to reproduce it. Find the shortest route that exposes the fact, then a route that lets the player miss its explanation.

| Question | How to check |
| --- | --- |
| What can the player already discover? | Open optional screens as soon as they become available. |
| What information is the player guaranteed to get before the decision? | Go straight to the decision, skipping detours. Check what remains explicit after skipping a scene. |
| How did the character learn this? | Check when the character was present, what private sources they had and when someone could have told them. Reverse the order of two visits if the game allows it. |

Distinguish arriving at a location, starting a conversation and advancing past the final line. Compare the states immediately before and after the relevant trigger. If possible, interrupt the conversation, return and reload a test save. Recheck titles that were already on screen and conversations that can be repeated.

## Report a finding others can verify

For each discrepancy, give the fact at issue, the route, the exact text or cue, its source, the intended timing and the impact on a choice or surprise. Distinguish what you observed in play, what you inferred from data and what you staged for testing. Flag any branches that remain uncertain.

Suggest the smallest change that addresses the problem and two checks, one on each side of the reveal. For example, keep a useful objective under a temporary title before the encounter. Then verify that the exact name appears after the conversation and survives a reload. Preserve intentional ambiguity. Keep audit-only requests read-only.
