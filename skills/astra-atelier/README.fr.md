[English](README.md) · **Français**

# Astra Atelier

**Retrouve la bonne référence et la bonne consigne sur le même écran.** Le guide ([français](SKILL.md) · [English](GUIDE.en.md)) aide ton agent à préparer le catalogue. Le générateur transforme ce catalogue en un fichier HTML autonome que tu peux envoyer ou conserver hors ligne.

Pour essayer la démo de l’équipe de playtest, ouvre `fr.html` en français ou `index.html` en anglais à la racine du pack. La page française utilise `catalogue.json` et la page anglaise utilise `catalogue.en.json`.

## Premier atelier

Dans ce dossier, avec Node.js 20 ou plus récent, lance la commande suivante. Aucune bibliothèque à installer.

```sh
node scripts/atelier.mjs examples/catalogue.json mes-balises.html
```

Ouvre ensuite `mes-balises.html` dans ton navigateur. Essaie « cartographe » dans la recherche, copie le prompt d’Ilan, puis efface la recherche pour exporter les trois consignes. Si le navigateur bloque le presse-papiers, sélectionne et copie le texte dans la fenêtre proposée.

Pour comparer avec la [version anglaise](examples/catalogue.en.json) des Balises, lance aussi cette commande et ouvre `my-beacons.html`.

```sh
node scripts/atelier.mjs examples/catalogue.en.json my-beacons.html
```

Tu peux aussi donner cette demande à ton agent.

> Utilise $astra-atelier pour rassembler mes références et mes prompts dans une page locale. Une fiche par personnage. Laisse les références ambiguës de côté. Préserve les noms et les textes à l’identique et vérifie un export avant de me donner le fichier.

## Format

Duplique [le catalogue des Balises](examples/catalogue.json). Remplis `title`, `subtitle` et le tableau `cards`. À la racine du JSON, le champ facultatif `lang` règle la langue de l’interface. Utilise `"fr"` (valeur par défaut) ou `"en"`. Les textes du catalogue restent tels que tu les as écrits. Pour proposer les deux langues, prépare un catalogue et un fichier HTML par langue.

Chaque fiche contient les champs suivants.

| Champ | Utilité |
|---|---|
| `id` | Identifiant unique comme `phare-2`, lettres minuscules ASCII ou chiffres, groupes séparés par un tiret |
| `name`, `role`, `description` | Nom, spécialité et présentation visible |
| `category` | Groupe à sélectionner dans le filtre |
| `prompts` | Au moins une paire de chaînes `label` et `text`. Une légende facultative `caption` est affichée et exclue de la copie |
| `tags` | Facultatif. Liste de mots ou d’expressions pour la recherche |
| `image`, `reference` | Facultatifs. Fichier relatif au JSON et nom de téléchargement sans extension ni @, par exemple `LouPortrait` |
| `icon`, `color` | Facultatifs. Icône en l’absence d’image, parmi `star`, `touch`, `pulse`, `book`, `gem`. Couleur comme `#ffcf91`. Autre icône ou champ absent, l’initiale est affichée |

Pour une image, place par exemple `lou.png` dans un sous-dossier `images` à côté du catalogue et ajoute `"image": "images/lou.png"` et `"reference": "LouPortrait"` à la fiche. L’image est incorporée telle quelle. Écris `@LouPortrait` directement dans les consignes qui en ont besoin.

### Copier un lot avec un préambule

Par défaut, la recherche filtre les fiches. Le lot rassemble **tous les prompts des fiches visibles** dans l’ordre du document, séparés par une ligne vide. Copier la fiche rassemble seulement les textes de la fiche active.

Avec des lots déjà rédigés, ajoute au niveau de `cards` le champ `batches`. Exemple à adapter à tes consignes.

```json
{
  "batches": [
    {"category": "Personnages", "text": "Consigne commune.\n01 Première demande.\n02 Deuxième demande."}
  ]
}
```

Fournis une entrée par catégorie. La copie et l’export du lot restituent alors **le texte complet du lot**, même si la recherche réduit les fiches affichées. Le compteur indique le nombre de prompts des fiches de la catégorie. Vérifie toi-même que les textes de lot leur correspondent. La copie d’un prompt ou d’une fiche reste individuelle.

## Limites et contrôle

- Le JSON UTF-8 est limité à 2 Mio. Images PNG, JPEG, WebP ou GIF de 8 Mio au plus chacune et 32 Mio cumulés avant encodage. Une image citée deux fois est comptée deux fois.
- Le générateur contrôle les signatures et extensions. Le navigateur décode les images. Utilise des fichiers locaux de confiance, sans lien symbolique ni chemin remontant. Un dossier de destination existant et un nom de fichier HTML inédit sont requis.
- La page ne fait aucune requête réseau. Les images incorporées conservent leurs métadonnées. Vérifie les textes et les images avant de partager le fichier.
- L’atelier permet de préparer des demandes à copier. Il ne pilote aucun service et ne lance aucun agent.

```sh
node --test tests/atelier.test.mjs
```

---

**Tikz1070** · [Découvrir le pack Astra Atelier](https://github.com/Tika1070/astra-atelier)
