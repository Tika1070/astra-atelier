**English** · [Français](README.fr.md)

# Narrative Continuity Audit

**Does the quest log give away the answer before the player has a chance to ask the question?**

Use the [English guide](GUIDE.en.md) to trace what a player can discover, what a scene assumes they already know and how a character learned it. The method works with a printed script or a recorded playthrough. If you have a JSON export, the [local search tool](scripts/motifs.mjs) can help you find clues across dialogue, item descriptions and UI text.

## Try the harbor example

Run this command from this directory with Node.js 20 or later. There are no packages to install.

```sh
node scripts/motifs.mjs examples/port.json "coeur d'ambre"
```

The [French sample](examples/port.json) returns two matches.

```jsonl
{"chemin":"/journal/0/titre","texte":"Retrouver le Cœur d’ambre"}
{"chemin":"/port/rencontre/1","texte":"Cœur d’ambre. C’est écrit sous la couche de peinture."}
```

Each row contains a path (`chemin`) and the original text (`texte`). The quest title reads “Find the Amber Heart.” The line at the harbor reads “Amber Heart. It's written under the paint.”

Suppose the player should learn the ship's name at the harbor. The quest details stay locked until the encounter ends, yet `titreVisibleDesLeDebut` (“title visible from the start”) is `true`. Opening the log could reveal the name early.

To check this in a game, open the log before speaking to anyone at the harbor. If the name appears, try “Find the missing ship” as a temporary title. Finish the conversation, reopen the log and reload a test save. The title should now show the ship's name, “Cœur d’ambre,” and keep it after reloading.

## Ask an agent to review a scene

Give the agent [SKILL.md](SKILL.md), the relevant excerpts and the story rule you want to preserve. The active instructions are in French and ask the agent to answer in the language of your request. Here's a prompt you can adapt.

> The player should learn the ship's name at the harbor. Review `examples/port.json` in read-only mode. Find the earliest screen that could give away the name, explain what the data establishes and propose an in-game test before and after the encounter.

## Search your own data

Pass a UTF-8 JSON file as the first argument, or use `-` to read standard input. Each additional argument is a search phrase. A string qualifies if it contains any of the phrases.

```sh
node scripts/motifs.mjs examples/port.json "navire" "peinture"
node scripts/motifs.mjs - "coeur d'ambre" < examples/port.json
```

The first command searches for “ship” or “paint.” The second reads the example from standard input and finds the ship's name even with the simplified spelling.

- The tool searches string values, including those in arrays. It skips keys and numbers.
- Substring matching ignores case and accents. The tool treats `œ` as `oe` and `æ` as `ae`, and collapses runs of punctuation, symbols and whitespace into one space. Every phrase must contain at least one letter or number.
- Each matching value produces one JSON line with its original text and a JSON Pointer path. In a path, `~0` stands for `~` and `~1` stands for `/`. A string at the root has the empty path `""`.
- The tool reads the entire document into memory. It makes no network requests and changes no files. French diagnostics go to standard error.

| Exit code | Meaning |
| --- | --- |
| `0` | At least one string matched. |
| `1` | No string matched (`Aucune correspondance dans les valeurs textuelles.`). |
| `2` | Invalid arguments, an unreadable file (`Lecture impossible.`) or invalid UTF-8 JSON (`Document JSON UTF-8 invalide.`). |

Results follow the order in which the tool visits the data. Check when each field becomes visible to establish the story timeline. Review paraphrases, phrases split across lines, visual clues and sound cues separately.

## Tests

```sh
node --test
```

The [tests](tests/motifs.test.mjs) cover the sample scenario, multiple search phrases, accents and ligatures, special characters in paths, empty results and invalid input.

---

**Tikz1070** · [Explore the Astra Atelier pack](https://github.com/Tika1070/astra-atelier)
