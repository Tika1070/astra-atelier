[English](README.md) · **Français**

# Rythme de combat

Un joueur voit deux nombres flotter avant le deuxième coup. Doit-on ralentir l’animation ? Dans cet exemple, déplacer le deuxième nombre de 230 ms suffit à le synchroniser. Ralentir l’action entière aggraverait le décalage si le nombre restait au même instant.

| Événement | Premier coup | Deuxième coup |
|---|---:|---:|
| Contact visible | 180 ms | 420 ms |
| Apparition du nombre | 190 ms | 190 ms |
| Écart au contact | +10 ms | **−230 ms** |

Données fictives. La méthode pour ton agent ([français](SKILL.md) · [English](GUIDE.en.md)) fonctionne aussi avec des captures et une description des règles.

## Essai local

Avec Node.js 20 ou plus récent, dans ce dossier, sans dépendance à installer.

```sh
node scripts/impacts.mjs examples/double.json
node scripts/impacts.mjs examples/vagues.json
node --test tests/impacts.test.mjs
```

Le [premier exemple](examples/double.json) signale un nombre précoce. Le [second](examples/vagues.json) distingue quatre contacts et deux vagues. Un écart négatif indique une avance. Le script mesure les repères fournis à la main ou par ton moteur. Il ne décode pas la vidéo.

## Format

Duplique un exemple pour chaque nouvelle action. Utilise une seule horloge et des entiers en millisecondes à partir d’une origine commune.

| Champ | Comment l’obtenir |
|---|---|
| `commandeMs` | Instant où le jeu accepte l’action |
| `margeMs` | Écart absolu toléré, seuil inclus. Les 20 ms des exemples servent à illustrer le calcul |
| `repriseMs` | Facultatif. Première nouvelle commande observée comme acceptée. Elle peut être mise en file avant la fin |
| `impacts` | Une entrée par paire unique de chaînes `vague` et `cible`. Distingue deux cibles identiques par leur instance |
| `contactMs`, `nombreMs` | Premier instant visible du contact et du nombre associé pour cette paire |
| `reactionMs` | Facultatif. Premier changement de pose en réaction au contact |

Un nombre groupé, une esquive sans chiffre ou un contact absent demandent une observation séparée. Conserve les données manquantes comme telles. L’outil compte les écarts des nombres et des réactions séparément. L’écart de reprise sert uniquement de repère.

Pour automatiser une vérification, ajoute `--check` après le nom de fichier. Le programme renvoie 1 en cas d’écart hors marge avec cette option, 2 pour une entrée invalide et 0 pour un rapport ordinaire ou un contrôle réussi.

## Prompt à essayer

> Utilise $jrpg-combat-timing sur les deux exemples. Quel instant modifier en premier ? Donne le test qui permettrait de distinguer un double appui d’un seul coup renforcé. Préserve les dégâts et le coût.

---

**Tikz1070** · [Découvrir le pack Astra Atelier](https://github.com/Tika1070/astra-atelier)
