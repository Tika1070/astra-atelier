**English** · [Français](README.fr.md)

# JRPG combat timing

A player sees two damage numbers pop up before the second hit lands. Should you slow down the animation? In this example, delaying the second number by 230 ms brings it into sync. Slowing down the whole attack while keeping the number at 190 ms would widen the gap.

| Event | First hit | Second hit |
|---|---:|---:|
| Visible contact | 180 ms | 420 ms |
| Damage number appears | 190 ms | 190 ms |
| Offset from contact | +10 ms | **−230 ms** |

These timings are fictional. You can also follow the [English guide](GUIDE.en.md) with screenshots and a description of the combat rules. The active skill file, [SKILL.md](SKILL.md), is in French and asks your agent to answer in the language of your request.

## Try it locally

Run these commands from this folder with Node.js 20 or later. There are no dependencies to install.

```sh
node scripts/impacts.mjs examples/double.json
node scripts/impacts.mjs examples/vagues.json
node --test tests/impacts.test.mjs
```

The script reads timestamps you record by hand or log in your engine. If you’re working from video, mark the events yourself first. The [first example](examples/double.json) produces this report in French.

```text
Vagues 2 · contacts 2 · marge ±20 ms
["A","crabe"]  nombre +10 ms  réaction +20 ms
["B","crabe"]  nombre -230 ms ⚠  réaction +10 ms
Commande → premier contact 180 ms
Reprise observée par rapport au dernier contact +210 ms
Écarts hors marge 1
```

Both waves (`Vagues`) hit the same crab. A negative offset means an event happened early. In wave B, the damage number (`nombre`) appears 230 ms early and the target reacts (`réaction`) 10 ms late. Only one offset falls outside the tolerance (`Écarts hors marge`). The first hit lands 180 ms after the command. The next recorded command was accepted 210 ms after the final hit (`Reprise observée`).

The [second example](examples/vagues.json) has four contacts across two waves. Here `non mesurée` means the trace contains no timestamp for the next command.

## Format

Copy an example for each action you want to check. Keep the French field names. Record all timestamps in whole milliseconds on the same clock, starting from a common origin.

| Field | What to record |
|---|---|
| `commandeMs` | When the game accepts the action |
| `margeMs` | Maximum allowed absolute offset, inclusive. The examples use 20 ms for illustration |
| `repriseMs` | Optional. The first time you observe the game accept another command. It may queue one before the attack ends |
| `impacts` | One entry per unique pair of strings `vague` (wave) and `cible` (target). Give each instance of the same enemy a distinct ID |
| `contactMs`, `nombreMs` | When contact and its damage number first become visible for that pair |
| `reactionMs` | Optional. The first visible change in the target’s pose in response to the hit |

Record grouped numbers, dodges with no damage number and missing contacts separately. Leave unknown timings unknown. The tool counts offsets for damage numbers and reactions separately. The time to the next command is for reference only.

For automated checks, add `--check` after the filename. Exit code `1` means an offset exceeded the tolerance in check mode. Invalid input returns `2`. A regular report or a passing check returns `0`.

## Try this prompt

> Use $jrpg-combat-timing on both examples. Which timing would you change first? Give me a test that can tell two button presses apart from a single boosted attack. Keep damage and cost unchanged.

---

**Tikz1070** · [Explore the Astra Atelier pack](https://github.com/Tika1070/astra-atelier)
