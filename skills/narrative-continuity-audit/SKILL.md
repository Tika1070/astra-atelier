---
name: narrative-continuity-audit
description: Repérer dans un jeu narratif les révélations prématurées, les indices manquants et les répliques qui supposent un savoir inaccessible au joueur ou au personnage.
---

# Vérifier qui sait quoi et à quel moment

[English guide](GUIDE.en.md) · Répondre dans la langue de la demande.

## Définir le fait à vérifier

Isoler une affirmation précise. « Un navire a disparu », « il s’appelle Cœur d’ambre » et « sa disparition était volontaire » exigent trois preuves distinctes. Retrouver le moment prévu pour le premier soupçon, la confirmation et le premier choix qui dépend de cette information. Citer ce qui établit cette intention. Si elle reste incertaine, formuler une question d’auteur et décrire les conséquences de chaque lecture.

## Retrouver les indices et leurs conditions d’accès

Chercher les formulations directes, les surnoms, les paraphrases et les traductions concernées. Pour un export JSON, le [script de recherche](scripts/motifs.mjs) facultatif repère les chaînes candidates. Voir [le mode d’emploi](README.fr.md) pour la commande et ses limites.

Pour chaque occurrence pertinente, remonter du texte à ce qui le présente. Vérifier la condition exacte qui rend le champ visible, l’événement qui la modifie et le moment où l’écran se rafraîchit. Examiner notamment les titres des entrées verrouillées, les noms des locuteurs, les descriptions d’objets, les objectifs, les sous-titres et les aperçus de sauvegarde. Une silhouette, une icône ou un changement de musique peuvent aussi donner un indice.

## Reconstituer le premier accès possible

Partir d’un état atteignable. Conserver la version, la langue, les choix et les prérequis utiles à la reproduction. Chercher le trajet le plus court qui expose le fait puis le trajet qui permet de manquer son explication.

| Question | Vérification utile |
| --- | --- |
| Que peut déjà découvrir le joueur ? | Ouvrir les écrans facultatifs dès leur premier accès. |
| Quelle information le jeu garantit-il avant la décision ? | Aller droit au but en évitant les détours. Relever ce qui reste explicite après une scène passée. |
| Comment le personnage l’a-t-il appris ? | Relever sa présence, ses sources privées et les occasions de transmission. Inverser deux visites si cet ordre est possible. |

Distinguer l’arrivée dans un lieu, le début d’un échange et la validation de sa dernière réplique. Comparer les états juste avant et juste après le déclencheur pertinent. Si le jeu le permet, interrompre l’échange, revenir et recharger une sauvegarde de test. Vérifier les titres déjà affichés et les conversations répétées.

## Rendre un constat vérifiable

Pour chaque écart, donner le fait en cause, le trajet, le texte ou le signe perçu, sa source précise, le moment attendu et l’effet sur le choix ou la surprise. Distinguer ce qui a été observé en jeu, déduit des données ou préparé artificiellement. Signaler les branches encore incertaines.

Proposer la correction la plus ciblée et deux contrôles qui encadrent la révélation. Par exemple, conserver un objectif utile sous un titre provisoire avant la rencontre, puis vérifier que le nom exact apparaît après la conversation et reste affiché au rechargement. Préserver les ambiguïtés voulues. Une demande d’audit seule reste en lecture seule.
