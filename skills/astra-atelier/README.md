**English** · [Français](README.fr.md)

# Astra Atelier

**Keep each reference image and its prompts on the same screen.** The [English guide](GUIDE.en.md) shows how to assemble a catalog. The generator turns it into a single HTML file you can share or keep offline. The active skill file, [SKILL.md](SKILL.md), is in French and asks your agent to answer in the language of your request.

The pack includes a playtest team demo in two languages. Open `index.html` for English or `fr.html` for French at the root of the pack. The English page uses `catalogue.en.json` and the French page uses `catalogue.json`.

## Build your first page

From this folder, run the following command with Node.js 20 or later. There are no dependencies to install.

```sh
node scripts/atelier.mjs examples/catalogue.en.json my-beacons.html
```

The terminal prints `Page HTML créée.` (“HTML page created”). Open `my-beacons.html` in your browser. Search for “cartographer”, copy Ilan’s prompt, then clear the search to export all three prompts. If your browser blocks clipboard access, copy the selected text in the dialog.

To compare it with the [original French example](examples/catalogue.json), run this command and open `mes-balises.html`. Search for “cartographe” (cartographer) to find Ilan.

```sh
node scripts/atelier.mjs examples/catalogue.json mes-balises.html
```

You can also give your agent this prompt.

> Use $astra-atelier to collect my reference images and prompts on one local page. Make one card per character. Set aside any references you can’t match with confidence. Preserve names and text exactly, and check an export before handing me the file.

## Format

Copy the [English example](examples/catalogue.en.json). Fill in `title`, `subtitle` and the `cards` array. The optional top-level `lang` field sets the language of the interface. Use `"en"` for English or `"fr"` for French, the default. The generator keeps your catalog text as written. To offer both languages, prepare one catalog and one HTML file per language.

Each card has the following fields.

| Field | What it does |
|---|---|
| `id` | A unique ID such as `phare-2`. Use lowercase ASCII letters or digits, with hyphens between groups |
| `name`, `role`, `description` | The name, specialty and introduction displayed on the card |
| `category` | The group a reader can select in the filter |
| `prompts` | An array of one or more objects with `label` and `text` strings. An optional `caption` appears on screen and stays out of the copied text |
| `tags` | Optional. A list of searchable words or phrases |
| `image`, `reference` | Optional. A file path relative to the JSON file and a download name without an extension or @ sign, such as `LouPortrait` |
| `icon`, `color` | Optional. Without an image, choose `star`, `touch`, `pulse`, `book` or `gem` and a color such as `#ffcf91`. A missing or unknown icon falls back to the first letter of the name |

To add a portrait, put `lou.png` in an `images` folder next to the catalog. Add `"image": "images/lou.png"` and `"reference": "LouPortrait"` to the card. The generator embeds the original image. Include `@LouPortrait` directly in any prompt that needs it.

### Copy a batch with shared instructions

By default, search filters the cards. A batch contains **all prompts on the visible cards** in document order, separated by a blank line. Copying a single card collects just that card’s prompts.

If you have already written a batch for each category, add `batches` alongside `cards`. This example uses the French catalog’s category name `Personnages` (“Characters”). The text contains a shared instruction followed by two numbered requests.

```json
{
  "batches": [
    {"category": "Personnages", "text": "Consigne commune.\n01 Première demande.\n02 Deuxième demande."}
  ]
}
```

Use one entry per category and match the category names exactly. Copying or exporting a batch now returns **the full text you supplied for that category**, even when search narrows the list of cards. The counter shows how many prompts are on the cards in the category. Check that your batch text matches those prompts. You can still copy an individual prompt or card.

## Limits and checks

- The UTF-8 JSON file can be up to 2 MiB. PNG, JPEG, WebP and GIF images can be up to 8 MiB each and 32 MiB combined before encoding. An image used twice counts twice.
- The generator checks file signatures and extensions. The browser decodes the images. Use trusted local files and paths without symlinks or `..` segments. Choose a new HTML filename in an existing folder.
- The page makes no network requests. Embedded images retain their metadata. Review text and images before sharing the file.
- The page prepares prompts for you to copy. It has no controls for external services and launches no agents.

```sh
node --test tests/atelier.test.mjs
```

---

**Tikz1070** · [Explore the Astra Atelier pack](https://github.com/Tika1070/astra-atelier)
