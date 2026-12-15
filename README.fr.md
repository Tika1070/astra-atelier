[English](README.md) · **Français**

<p align="center">
  <img src="docs/couverture-fr.png" alt="Astra Atelier, par Tikz1070. Du premier prompt au dernier playtest." width="100%">
</p>

<p align="center">
  <a href="https://github.com/Tika1070/astra-atelier/archive/refs/heads/main.zip"><strong>Télécharger le pack</strong></a>
  · <a href="docs/atelier-fr.png">Voir la démo</a>
  · <a href="docs/mobile-fr.png">Sur téléphone</a>
  · <a href="skills/astra-atelier/README.fr.md">Créer mon atelier</a>
</p>

# Astra Atelier

**Rassemble tes personnages, leurs images de référence et tes prompts dans une seule page que tu peux ouvrir hors ligne.** Pour ton premier essai, on t’a préparé une équipe de playtest avec quatre profils et douze consignes prêtes à copier.

1. Télécharge le pack et décompresse-le.
2. Ouvre **`fr.html`** dans ton navigateur. Tu peux passer à l’anglais avec le bouton **English**. Pas de compte, de serveur ou de logiciel à installer.
3. Sélectionne **Astra → Double frappe**. Copie le prompt et donne-le à ton assistant avec une description de ton combat ou une capture. Le navigateur n’envoie rien à ta place.

[![Le catalogue ouvert sur la fiche d’Astra. Les quatre rôles, le moteur de recherche et les commandes de copie sont visibles.](docs/atelier-fr.png)](docs/atelier-fr.png)

## « J’appuie une fois. Pourquoi ça frappe deux fois ? »

Ça pourrait être un deuxième ordre, une attaque à deux temps, ou un chiffre qui s’affiche trop tôt. Voici comment l’équipe s’y prend.

| Profil | Ce qu’il vérifie | Essai |
|---|---|---|
| [**Astra**](agents/astra.toml) · Direction | Quel test départage les explications sans modifier le jeu ? | [Comparer les hypothèses](docs/double-frappe.md) |
| [**Pulse**](agents/pulse.toml) · Commandes | Combien d’actions le jeu a-t-il acceptées pour un seul geste ? | [Tracer un appui dans le navigateur](skills/game-touch-qa/README.fr.md) |
| [**Tempo**](agents/tempo.toml) · Combat | Le deuxième chiffre apparaît-il au deuxième contact ? | [Mesurer le décalage en millisecondes](skills/jrpg-combat-timing/README.fr.md) |
| [**Écho**](agents/echo.toml) · Récit | Si le jeu révèle une information trop tôt, quel écran la laisse passer ? | [Trouver le nom caché du bateau](skills/narrative-continuity-audit/README.fr.md) |

Dans [la trace d’exemple](skills/jrpg-combat-timing/examples/double.json), les deux nombres apparaissent à **190 ms**. Le second coup touche à **420 ms**. On peut déjà tester une correction visuelle de 230 ms. Pour savoir si l’action a coûté deux fois son prix, il faudra encore vérifier le journal des commandes.

## Crée ta propre page

Le [générateur Astra Atelier](skills/astra-atelier/README.fr.md) fonctionne avec un simple fichier JSON et des images locales. Tu gardes la main sur les noms, les références `@Nom`, les consignes communes et l’ordre des lots. Le fichier HTML final embarque les images et les prompts. Vérifie son contenu avant de le partager.

Avec Node.js 20 ou plus récent, ouvre un terminal à la racine du pack et essaie cette commande. Elle fabrique une galerie de personnages avec trois prompts de dialogue.

```sh
node skills/astra-atelier/scripts/atelier.mjs skills/astra-atelier/examples/catalogue.json mes-balises.html
```

Ouvre **`mes-balises.html`**. Pour personnaliser la galerie, pars d’une copie du [petit exemple](skills/astra-atelier/examples/catalogue.json) ou du [catalogue complet de l’équipe](catalogue.json). Utilise un nouveau nom de sortie à chaque essai.

## Utilise les méthodes avec ton agent

**Un skill** contient une méthode et ses outils. **Un profil** indique à un agent quelle question traiter. Ce pack contient quatre skills autonomes, dont le générateur de pages, et quatre profils de playtest. Tu peux choisir un seul dossier.

- **Dans une conversation** · Ouvre le guide `SKILL.md` du sujet qui t’intéresse et transmets-le avec le prompt et les preuves pertinentes. Pour utiliser ses scripts, fournis le dossier complet dans un environnement local.
- **Dans un projet Codex** · Copie les dossiers voulus depuis [skills/](skills/) vers `.agents/skills/`. Pour les profils facultatifs, copie les fichiers de [agents/](agents/) vers `.codex/agents/`. Vérifie les noms existants avant la copie. Le rôle demande une lecture seule, les permissions restent celles de la session. Consulte [les skills](https://developers.openai.com/codex/skills/) et [les sous-agents](https://developers.openai.com/codex/subagents/) pour la configuration.
- **Sans IA** · Les outils de mesure, de recherche, de capture des gestes et de génération de page s’utilisent directement. Chaque dossier contient un exemple et ses limites.

> Demande à Astra de mener le playtest avec Pulse et Tempo si nécessaire. Compare les deux traces du dossier jrpg-combat-timing. Qu’est-ce que tu sais sur les impacts et que dois-tu encore vérifier sur les commandes ? Garde mes fichiers intacts.

Les trois outils de playtest sont aussi disponibles séparément sur GitHub. Choisis [les gestes](https://github.com/Tika1070/game-touch-qa/blob/main/README.fr.md), [les impacts](https://github.com/Tika1070/jrpg-combat-timing/blob/main/README.fr.md) ou [la continuité du récit](https://github.com/Tika1070/narrative-continuity-audit/blob/main/README.fr.md).

## Vérifie le pack

Les outils n’ont aucune dépendance à télécharger. Pour rejouer les tests sous Node.js, depuis la racine du pack, exécute la commande suivante.

```sh
node --test
```

Les tests couvrent entre autres les entrées invalides, les contacts simultanés, la reprise des gestes, les ligatures et la conservation des consignes. La démo présente des exemples fictifs.

---

<p align="center"><strong>✦ &nbsp; Tikz1070 &nbsp; ✦</strong><br>Création et playtest de jeux indépendants</p>
