[English](double-hit.md) · **Français**

# Un appui, deux chiffres

**Retour du joueur** — « Quand je touche le bouton, j’ai l’impression d’avoir payé deux fois. »

Astra demande deux prises du même tour. La première utilise l’action de base, la seconde sa variante renforcée. Même adversaire, même sauvegarde de test, même position de caméra. Avant de commencer, il faut connaître le coût prévu et le nombre d’impacts de chaque variante.

## Ce que Pulse peut établir

Un seul contact peut produire `pointerdown`, `pointerup`, `lostpointercapture` et `click`. [La sonde tactile](../skills/game-touch-qa/README.fr.md) permet de le voir. Cherche ensuite l’identifiant de commande accepté dans les journaux du jeu, puis relève les ressources consommées.

- Deux commandes distinctes pour un seul appui donnent une piste côté contrôles.
- Une seule commande et deux dépenses inattendues invitent à vérifier la résolution du coût.
- Une seule dépense correcte amène à examiner la présentation.

## Ce que Tempo peut établir

Depuis la racine du pack, essaie les deux traces fictives.

```sh
node skills/jrpg-combat-timing/scripts/impacts.mjs skills/jrpg-combat-timing/examples/double.json
node skills/jrpg-combat-timing/scripts/impacts.mjs skills/jrpg-combat-timing/examples/vagues.json
```

Le premier rapport isole le nombre du second coup, en avance de 230 ms. Le second montre deux vagues qui touchent chacune deux cibles. Étalées en quatre frappes successives, elles changeraient le rythme prévu.

## Décision proposée

Si le coût est correct, déplace uniquement le deuxième nombre jusqu’au contact correspondant. Rejoue l’enchaînement sans son, puis avec une cible qui disparaît au premier coup. Le joueur doit pouvoir désigner les contacts et la dépense doit rester identique.

Si le journal manque, laisse la question de la dépense ouverte. Une prise vidéo des deux nombres ne permet pas de conclure.
