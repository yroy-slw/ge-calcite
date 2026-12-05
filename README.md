# ge-calcite

Calcite à l'État de Genève : le thème GE, la coque ge.ch, des patterns et des vues de référence,
dans un Storybook. Calcite est consommé directement depuis npm (`@esri/calcite-components`, version fixée) ;
aucun composant n'est copié ni redessiné.

**But** : construire les vues des apps cartographiques sur mesure directement dans les composants réels,
relisibles dans le navigateur, testées (accessibilité, validité Calcite), et réutilisables telles quelles
par les développeurs.

## Démarrer

Prérequis : Git et Node.js 20 ou plus récent.

```
git clone https://github.com/yroy-slw/ge-calcite.git
cd ge-calcite
npm install
npm run storybook
```

Le Storybook s'ouvre sur http://localhost:6006.

## Contenu

| Dossier | Contenu |
|---|---|
| `src/theme/` | Tokens GE-DESIGN et thème Calcite (`ge-calcite.css`) |
| `src/patterns/` | Coque ge.ch, cadre d'app cartographique, étape, carte, états, formulaire |
| `src/views/` | Vues de référence (GeoAC : arrivée, analyse terminée) |
| `scripts/` | Contrôles : validité Calcite, capture et audit axe de chaque story |
| `CLAUDE.md` | Conventions à suivre pour créer une vue (humains et IA) |

## Contrôles

```
npm run lint:calcite      # balises et attributs Calcite valides, aucun déprécié
npm run build-storybook   # construit le Storybook statique
npm run check             # capture + audit d'accessibilité de chaque story → rapports/
```

`npm run check` utilise Chromium : la première fois, `npx playwright install chromium`.

## Demander une nouvelle vue

Voir [docs/demander-une-vue.md](docs/demander-une-vue.md).

## Limites

- La carte ArcGIS n'est pas branchée (accès via le SITG) : zone de remplacement, contrôles Calcite réels.
- Le header et le footer ge.ch sont chargés depuis `static.rec.etat-ge.ch`. Hors réseau, une version
  de repli s'affiche.
- Calcite est sous licence Esri (Master License Agreement).
