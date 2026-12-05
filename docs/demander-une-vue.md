# Demander une nouvelle vue

Une vue = une ou plusieurs stories dans `src/views/<app>/`. Claude (ou un développeur) la construit
à partir des patterns et des vues de référence, en suivant `CLAUDE.md`.

## Ce qu'il faut donner

1. **L'app et l'écran** : « GeoAC, écran Historique de mes analyses ».
2. **La tâche de l'usager** : ce qu'il vient faire, en une phrase.
3. **Le contenu** : informations affichées, actions possibles, états à prévoir (vide, erreur, chargement).
4. **La vue de référence la plus proche** : « comme GeoAC 4 - Analyse terminée ».

## Exemple de demande

> Dans ge-calcite, crée la vue GeoAC « 5 - Historique de mes analyses ».
> L'usager retrouve ses analyses précédentes pour rouvrir un rapport.
> Panneau Projet remplacé par un panneau « Historique » : liste des analyses (lieu, opération, date, nombre de contraintes),
> une action « Ouvrir le rapport » par analyse. États : liste vide (aucune analyse encore), chargement.
> Même cadre et même carte que GeoAC 4.
> Suis CLAUDE.md, lance les contrôles, et montre-moi les captures.

## Ce qu'on reçoit

- Les nouvelles stories, visibles dans le Storybook (`git pull`, puis le navigateur).
- Les contrôles passés : Calcite valide, 0 violation axe.
- Le code de la vue, réutilisable tel quel par l'équipe de développement.
