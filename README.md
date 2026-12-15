**English** · [Français](README.fr.md)

<p align="center">
  <img src="docs/couverture.png" alt="Astra Atelier by Tikz1070. From first prompt to final playtest." width="100%">
</p>

<p align="center">
  <a href="https://github.com/Tika1070/astra-atelier/archive/refs/heads/main.zip"><strong>Download the kit</strong></a>
  · <a href="docs/atelier.png">Desktop preview</a>
  · <a href="docs/mobile.png">Mobile preview</a>
  · <a href="skills/astra-atelier/">Build your own</a>
</p>

# Astra Atelier

**Keep your characters, reference images and prompts together on one offline page.** Try it with a playtest crew of four specialists and twelve prompts you can use on your own game.

1. Download the kit and unzip it.
2. Open **`index.html`** in your browser. Switch to French with the **Français** button. The demo works offline without an account or a server.
3. Choose **Astra → Double hit**. Copy the prompt and give it to your assistant with a screenshot or a description of your combat system. You decide what to share.

[![Astra’s playtest card with four roles, searchable prompts and copy controls.](docs/atelier.png)](docs/atelier.png)

## “I tapped once. Why did it hit twice?”

The game might have accepted a second command. The attack might be a two-hit move. Or the second damage number might have appeared too early. Give each crew member a question they can answer.

| Profile | What to check | Try it |
|---|---|---|
| [**Astra**](agents/astra.toml) · Playtest lead | Which test would tell those explanations apart? | [Compare the evidence](docs/double-hit.md) |
| [**Pulse**](agents/pulse.toml) · Controls | How many commands did the game accept for one tap? | [Trace a gesture in the browser](skills/game-touch-qa/) |
| [**Tempo**](agents/tempo.toml) · Combat | Does the second number appear on the second hit? | [Measure the gap in milliseconds](skills/jrpg-combat-timing/) |
| [**Écho**](agents/echo.toml) · Story | Which screen gives away a secret before the player learns it? | [Find the hidden ship name](skills/narrative-continuity-audit/) |

In the [sample trace](skills/jrpg-combat-timing/examples/double.json), both numbers appear at **190 ms**. The second hit lands at **420 ms**. Try delaying just the second number by **230 ms**. You’ll still need the command log to tell whether the player paid twice.

## Build your own page

The [Astra Atelier generator](skills/astra-atelier/) takes a JSON file and local images. You control the names, `@Reference` tags, shared instructions and order of each batch. The resulting HTML file includes the images and prompts. Check its contents before sharing it.

With Node.js 20 or later, run this command from the root of the kit to build a character gallery with three dialogue prompts.

```sh
node skills/astra-atelier/scripts/atelier.mjs skills/astra-atelier/examples/catalogue.en.json my-beacons.html
```

Open **`my-beacons.html`**. To make your own gallery, copy the [two-character example](skills/astra-atelier/examples/catalogue.en.json) or the [full crew catalog](catalogue.en.json). Pick a fresh output filename each time.

## Bring the crew into your project

A **skill** provides a method and tools. A **profile** gives an agent a job. The kit has four independent skills, including the page generator, and four optional playtest profiles.

- **In a chat** · Share the relevant `GUIDE.en.md` with the prompt and the evidence you want your assistant to examine. Running scripts locally requires the full skill folder.
- **In Codex** · Copy the folders you want from [skills/](skills/) into `.agents/skills/`. For the optional profiles, copy files from [agents/](agents/) into `.codex/agents/`. Check for existing names first. The profiles ask agents to work read-only. Your session controls their permissions. See the setup guides for [skills](https://developers.openai.com/codex/skills/) and [subagents](https://developers.openai.com/codex/subagents/).
- **On your own** · Use the tools directly. Each folder includes a worked example and explains what the results can establish. The active skill files and command-line messages are in French. English guides explain the commands and output.

> Have Astra lead a playtest. Bring in Pulse and Tempo if useful. Compare the two traces in jrpg-combat-timing. What can we conclude about the hits, and what do we still need to check about input? Leave my files intact.

You can also get the three playtest tools individually on GitHub. Pick [touch input](https://github.com/Tika1070/game-touch-qa), [combat timing](https://github.com/Tika1070/jrpg-combat-timing) or [story continuity](https://github.com/Tika1070/narrative-continuity-audit).

## Run the tests

Run this from the root of the kit with Node.js. There are no packages to install.

```sh
node --test
```

Tests cover invalid inputs, simultaneous hits, interrupted gestures, ligatures and prompt preservation. The demo uses fictional examples.

---

<p align="center"><strong>✦ &nbsp; Tikz1070 &nbsp; ✦</strong><br>Independent game development and playtesting</p>
