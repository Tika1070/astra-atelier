---
name: game-touch-qa
description: Diagnostiquer les commandes tactiles des jeux web, les validations multiples, les déplacements persistants et les gestes perdus après une interruption ou un changement d’écran.
---

# Contrôler un jeu web au toucher

[English guide](GUIDE.en.md) · Répondre dans la langue de la demande.

Partir du geste qui pose problème. Identifier l’écran initial, la commande attendue, son moment de validation et l’état à retrouver ensuite. Utiliser une partie de test. Relever la version, le navigateur, la taille de la zone de jeu en pixels CSS, l’orientation et le type d’entrée. Préciser si le toucher est réel ou émulé.

## Suivre le geste jusqu’au jeu

1. Reproduire le trajet le plus court. Refaire le même parcours en retirant une seule cause possible, par exemple le second doigt ou la rotation.
2. Si une trace aide au diagnostic, relire [le script facultatif](scripts/gestes.js) et suivre [son mode d’emploi](README.fr.md#observer-les-événements). Choisir le contexte de la page ou du cadre qui reçoit les gestes. Arrêter le suivi à la fin du test.
3. Reconstituer chaque contact entre `pointerdown` et `pointerup` ou `pointercancel` avec son `pointerId`. Un même numéro peut resservir. La perte de capture peut accompagner un relâchement normal ou intervenir alors que le doigt touche encore l’écran. Vérifier qui possède le geste à cet instant.
4. Compter séparément les commandes que le jeu accepte, à partir d’un journal existant ou d’un point d’arrêt sur le traitement de l’action. Réserver les points d’arrêt à l’étude du chemin d’exécution, car ils perturbent les délais. Sans accès à ce niveau, décrire les changements visibles et garder le nombre de commandes inconnu.
5. Pour une action ponctuelle, rapprocher le nombre de validations de la règle du jeu. Pour une commande continue, vérifier le début, la fin et la valeur de l’entrée au retour. Distinguer la dernière direction demandée de l’inertie du personnage.

## Choisir une contre-épreuve

| Symptôme | Parcours utile | Ce qui tranche |
| --- | --- | --- |
| Le menu s’ouvre puis se referme | Appuyer une fois. Refaire en gardant le doigt posé jusqu’à l’apparition du menu. | Identifier la vue qui reçoit chaque validation. Vérifier si le relâchement ou le clic active une commande du nouvel écran. |
| Le héros repart après la pause | Maintenir une direction avec un doigt, ouvrir le menu avec l’autre, relever le premier doigt dans le menu puis reprendre. | Au retour, contrôler le propriétaire du joystick, la direction et la destination automatique avant tout nouveau geste. |
| Une liste déclenche une action | Commencer un balayage sur un bouton et le terminer au-dessus d’un autre. Comparer avec un toucher bref. | Vérifier le défilement, les annulations et le nombre d’actions acceptées. Examiner la portée de la capture et de `touch-action`. |
| La cible change selon le cadrage | Rejoindre la même cible avant et après rotation ou zoom. Interrompre le trajet au joystick. | Comparer le rectangle actuel du canevas, la projection sur le sol et la cible encore à portée à l’arrivée. Vérifier qu’un trajet interrompu ne déclenche aucune interaction différée. |
| Un geste survit à une interruption | Masquer puis rouvrir l’onglet pendant un appui. Refaire avec une rotation, puis une perte de focus. | Suivre la fin des contacts actifs, les commandes en attente et le premier geste neuf. Contrôler chaque interruption séparément. |

Sur petit écran, relever aussi la zone réellement disponible sous les bandeaux et les messages temporaires. Essayer un défilement jusqu’à la dernière commande. Si le jeu accepte plusieurs entrées, reprendre à la souris puis vérifier le clavier avec et sans navigation préalable par Tab.

## Rendre un constat reproductible

Donner les gestes dans l’ordre, l’attendu, l’observation, le nombre de reproductions sur le nombre d’essais et la trace la plus courte qui éclaire le problème. Distinguer les faits observés, la cause déduite et les vérifications encore nécessaires. Si une correction est demandée, rejouer le cas initial et sa contre-épreuve, y compris le premier geste après la reprise.
