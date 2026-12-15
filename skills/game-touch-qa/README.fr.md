[English](README.md) · **Français**

# Game Touch QA

Un personnage continue de marcher après une pause. Un seul toucher ouvre puis referme un menu. Comment savoir si le jeu a interprété deux fois le même geste ?

[Le guide pour agent](SKILL.md) propose des parcours de test pour les jeux web. [Le script de console](scripts/gestes.js) aide à retrouver l’ordre des événements du navigateur. Les deux s’utilisent séparément, sans bibliothèque à installer.

## Essai à deux doigts

Voici un exemple fictif pour un jeu où la pause interrompt la marche et où un nouvel appui est nécessaire pour repartir. Avant le test, ouvrir si possible le journal des commandes acceptées par le jeu. Pour la marche, compter un départ chaque fois que le personnage passe de l’arrêt au mouvement.

| Geste | Commandes attendues à cette étape |
| --- | --- |
| Maintenir le joystick vers la droite avec le premier doigt | 1 début de marche |
| Toucher Pause avec le second doigt, puis relever ce doigt | 1 ouverture de menu et arrêt de la marche |
| Relever le premier doigt dans le menu | 0 validation |
| Toucher Reprendre une fois | 1 fermeture de menu, 0 nouveau départ, 0 action de jeu |
| Attendre brièvement sans toucher l’écran, puis pousser de nouveau le joystick | 0 départ pendant l’attente, puis 1 début de marche |

Si le personnage repart trop tôt, refaire le test en relâchant le joystick **avant** d’ouvrir le menu. Une différence entre les deux essais oriente la recherche vers le traitement du premier doigt pendant la pause.

## Observer les événements

1. Ouvrir une partie de test. Si le jeu est dans un cadre intégré, sélectionner ce cadre dans la console des outils de développement.
2. Lire [scripts/gestes.js](scripts/gestes.js), puis exécuter son contenu entier dans la console. Si `suiviGestesQA` existe déjà, le script refuse de s’installer. Laisser intact tout objet dont l’origine est inconnue.
3. Revenir au jeu et reproduire le geste. Un passage par les outils de développement peut lui-même provoquer une perte de focus.
4. Afficher la trace avant de l’arrêter.

```js
console.table(window.suiviGestesQA.lire())
```

5. Une fois la lecture terminée, retirer les écouteurs et vider la trace.

```js
window.suiviGestesQA.arreter()
```

L’arrêt enlève aussi la propriété temporaire du script. Une copie déjà affichée peut rester dans la console. Pour un nouvel essai indépendant, exécuter à nouveau le script.

### Lire une trace

Voici un exemple fictif de fin d’appui.

| ms | evenement | pointeur | type |
| --- | --- | --- | --- |
| 810 | pointerdown | 7 | touch |
| 925 | pointerup | 7 | touch |
| 926 | lostpointercapture | 7 | touch |
| 929 | click | 7 | touch |

Un seul contact peut produire ces quatre lignes. Si le journal du jeu indique deux validations, chercher quelle commande a traité le relâchement et quelle commande a traité le clic. Sans journal, décrire la réaction visible et laisser le nombre de validations à confirmer.

## Ce que mesure le script

- Il garde en mémoire les 128 derniers événements observés. Le temps `ms` est arrondi à la milliseconde depuis l’installation, au moment où l’écouteur reçoit l’événement.
- Il relève `pointerdown`, `pointerup`, `pointercancel`, `lostpointercapture` et `click`. Les champs `pointeur` et `type` dépendent du navigateur et de l’événement. Le clavier peut aussi produire un clic.
- Il relève la perte de focus de la fenêtre avec `blur`, la visibilité du document avec `visibilitychange` et, si disponible, le changement de `screen.orientation` sous le nom `rotation`.
- Les écouteurs sont passifs. Le script ne collecte ni coordonnées, ni texte, ni touches, ni identifiants d’éléments, ni adresses. Il n’envoie aucune donnée et n’écrit aucun fichier.

La trace ignore les déplacements intermédiaires du doigt et la cible des événements. Elle ne mesure ni la latence physique ni les commandes acceptées par le moteur. Distinguer les essais sur appareil réel des essais par émulation.

## Tester le script

Depuis ce dossier, avec Node.js 20 ou plus récent, exécuter les tests sur des événements simulés.

```sh
node --test tests/gestes.test.mjs
```

Ils couvrent deux contacts simultanés, les interruptions, la limite des 128 lignes, le refus d’une seconde installation et le nettoyage après arrêt ou échec. Le script de console s’utilise directement dans le navigateur, sans Node.js.

---

**Tikz1070** · [Découvrir le pack Astra Atelier](https://github.com/Tika1070/astra-atelier)
