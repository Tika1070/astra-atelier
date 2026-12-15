[English](README.md) · **Français**

# Audit de continuité narrative

**Le journal de quêtes donne-t-il la réponse avant que le joueur pose la question ?**

Ce dossier réunit une [méthode d’audit pour agent](SKILL.md) et un [outil de recherche locale](scripts/motifs.mjs). La méthode aide à reconstituer ce qu’un joueur peut découvrir, ce qu’une scène suppose déjà connu et ce que son interlocuteur a réellement appris. Elle fonctionne aussi avec des dialogues sur papier ou une partie enregistrée.

## Essai rapide

Avec Node.js 20 ou plus récent, depuis ce dossier, lancer la commande suivante. Aucune installation de paquet n’est nécessaire.

```sh
node scripts/motifs.mjs examples/port.json "coeur d'ambre"
```

Le [petit scénario du port](examples/port.json) contient deux résultats.

```jsonl
{"chemin":"/journal/0/titre","texte":"Retrouver le Cœur d’ambre"}
{"chemin":"/port/rencontre/1","texte":"Cœur d’ambre. C’est écrit sous la couche de peinture."}
```

Supposons que le joueur doive apprendre le nom du navire au port. Le journal verrouille le contenu de la quête jusqu’à la fin de la rencontre. Pourtant, `titreVisibleDesLeDebut` vaut `true`. Le titre peut donc lui souffler le nom dès l’ouverture du journal.

Pour le vérifier dans un jeu, ouvrir le journal avant de parler au port. Si le nom apparaît, essayer « Retrouver le navire disparu » comme titre provisoire. Terminer la conversation, rouvrir le journal puis recharger une sauvegarde de test. Le titre devrait désormais conserver le nom « Cœur d’ambre ».

## Faire examiner une scène par un agent

Fournir à l’agent le [guide](SKILL.md), les extraits concernés et la règle narrative à préserver. Exemple de demande à adapter à son projet.

> Le nom du bateau doit être révélé au port. Examine `examples/port.json` en lecture seule. Trouve le premier écran susceptible de divulguer le nom, explique ce que les données permettent de conclure et propose un test en jeu avant et après la rencontre.

## Rechercher dans ses propres données

Le premier argument désigne un fichier JSON UTF-8. Utiliser `-` pour lire l’entrée standard. Chaque argument suivant ajoute une expression possible. Une seule correspondance suffit.

```sh
node scripts/motifs.mjs examples/port.json "navire" "peinture"
node scripts/motifs.mjs - "coeur d'ambre" < examples/port.json
```

- La recherche porte sur les valeurs textuelles, tableaux compris. Elle ignore les clés et les valeurs numériques.
- Elle cherche une sous-chaîne, sans distinction de casse ni d’accents. Elle rapproche `œ` de `oe` et `æ` de `ae`. Elle ramène ponctuation, symboles et espaces successifs à une espace. Chaque motif doit contenir au moins une lettre ou un chiffre.
- Chaque valeur retenue produit une seule ligne JSON avec le texte original et son chemin JSON Pointer. Dans ce chemin, `~0` représente `~` et `~1` représente `/`. Une chaîne à la racine a pour chemin `""`.
- Le programme lit un document entier en mémoire, sans accès réseau ni modification des fichiers. Les diagnostics vont sur la sortie d’erreur.

| Code de sortie | Signification |
| --- | --- |
| `0` | Au moins une valeur correspond. |
| `1` | Aucune valeur ne correspond. |
| `2` | Arguments invalides, lecture impossible ou JSON UTF-8 invalide. |

L’ordre des résultats suit le parcours des données. Seules les conditions d’affichage permettent d’établir la chronologie. Les paraphrases, les expressions réparties entre plusieurs répliques et les indices visuels ou sonores demandent un examen séparé.

## Tests

```sh
node --test
```

Les [tests](tests/motifs.test.mjs) couvrent le scénario, les motifs multiples, les accents et ligatures, les chemins ambigus, les résultats vides et les entrées invalides.

---

**Tikz1070** · [Découvrir le pack Astra Atelier](https://github.com/Tika1070/astra-atelier)
