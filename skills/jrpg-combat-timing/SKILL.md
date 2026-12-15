---
name: jrpg-combat-timing
description: Diagnostiquer le rythme d’un combat de RPG, les coups multiples confus, les nombres désynchronisés, le HUD qui masque une décision ou une reprise des commandes trop tardive.
---

# Retrouver le moment du contact

[English guide](GUIDE.en.md) · Répondre dans la langue de la demande.

Commencer avec ce que le joueur a vu. À la fin du tour, peut-il dire qui a agi, combien de fois, sur qui, et ce qui a changé pour sa prochaine décision ? Choisir le premier point où son récit diverge de l’action prévue.

## Séparer les trois lectures

1. **Décision.** Depuis le même état de départ, comparer une action simple, sa version renforcée et, si elle existe, l’attente volontaire d’un allié. Noter le coût, le risque pris en attendant, la garde restante et la prochaine personne prête. Conserver les faiblesses encore inconnues du joueur.
2. **Résolution.** Compter les commandes acceptées, les ressources consommées et les résultats par cible. Deux résultats dans une mise à jour peuvent être légitimes. Une attaque de zone à deux vagues sur trois cibles donne six résultats, avec deux temps forts. Identifier les vagues depuis le contrat de l’action ou la chorégraphie.
3. **Présentation.** Sur une même horloge, relever chaque contact visible, le début du recul, l’apparition du nombre et la variation de garde. Comparer la première action du combat et une répétition en fin de rencontre. Écouter puis rejouer sans son.

En cas de double déclenchement suspect, relier l’entrée physique à la commande acceptée avant de compter les chiffres. Chercher un identifiant d’action commun et vérifier la dépense. Si le nombre de commandes reste inconnu, conserver les deux hypothèses.

## Mesurer sans inventer

Une vidéo permet de dater des images. Rapporter sa cadence et l’incertitude. Pour une cadence variable, utiliser les horodatages des images. Un bouton redevenu visible ne prouve pas la reprise des commandes. Chercher la première nouvelle commande acceptée et distinguer une attente imposée par les règles du délai d’animation.

Pour une trace en millisecondes sur la même horloge, voir le [format documenté](README.fr.md#format) et utiliser [impacts.mjs](scripts/impacts.mjs). La marge doit venir du cas étudié. Sans mesures, donner un protocole de capture et conserver le diagnostic ouvert.

## Choisir une correction minimale

- Si le calcul est juste, relier chaque nombre à son contact visible. Ne jamais réappliquer les dégâts pour animer la seconde frappe. Tester un ennemi qui disparaît entre deux coups, une rupture de garde et l’interruption d’une attaque.
- Si deux choix changent réellement l’état mais paraissent identiques, améliorer la prévision du coût et la réaction de la cible avant de proposer un changement d’équilibrage.
- Vérifier les recouvrements à taille réelle sur le plus petit écran visé. Conserver une réaction lisible avec mouvement réduit. Couper les effets en retard au changement de scène.

Livrer le premier écart, sa preuve, le changement proposé et une contre-épreuve qui pourrait invalider le diagnostic. Séparer simulation, trace instrumentée, observation vidéo et ressenti.
