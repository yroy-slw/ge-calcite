# Conventions du dépôt ge-calcite

Ce dépôt montre comment l'État de Genève assemble les web components **Calcite** (Esri) :
thème GE, coque ge.ch, patterns, vues de référence. Il sert à construire de nouvelles vues
d'apps cartographiques sur mesure **directement en code**, sans maquette Figma intermédiaire.

## Construire une nouvelle vue

1. Lire une vue de référence proche (`src/views/geoac/`) et les patterns (`src/patterns/`).
2. Créer `src/views/<app>/<app>.stories.js` (une story par écran ou par état) et
   `src/views/<app>/donnees.js` (données fictives).
3. Assembler avec les patterns existants (`coque`, `cadreApp`, `etape`, `carte`, `etatVide`, `etatErreur`,
   `etatChargement`). Créer un nouveau pattern seulement si le besoin revient dans plusieurs vues ;
   il va alors dans `src/patterns/` avec sa story.
4. Contrôler (voir plus bas) et corriger jusqu'à 0 erreur.
5. Faire une capture de chaque nouvelle story et la regarder avant de rendre la main.

## Règles

**Composants**
- Uniquement des composants Calcite (`calcite-*`) et la coque ge.ch (`coque()`, header et footer repris de ge.ch).
  Pas de composant maison quand Calcite en a un. Pas d'autre librairie d'interface.
- Version de Calcite fixée dans `package.json`. Sa documentation fait foi :
  `node_modules/@esri/calcite-components/dist/docs/docs.json` (props, slots, variables CSS, dépréciations).
  Vérifier un attribut dans ce fichier avant de l'utiliser ; ne jamais en inventer.
- Aucun attribut déprécié (le contrôle les refuse). Ex. `calcite-block` : `expandable` et `expanded`,
  pas `collapsible` ni `open`.

**Styles**
- Couleurs, polices, arrondis : uniquement des tokens, `var(--md-…)` (GE) ou `var(--calcite-…)`.
  Aucune valeur en dur (#hex, rgb, px de couleur).
- Le thème Calcite se règle seulement dans `src/theme/ge-calcite.css`.
- Les styles de mise en page vont dans `src/patterns/ge-base.css`, classes préfixées `ge-`.

**Contenu**
- Libellés en français, ton GE : verbes d'action sur les boutons, phrases courtes.
- Données fictives uniquement. Les éléments à personnaliser s'écrivent entre accolades : `{Nom de la couche}`.
- Pas de thème sombre.

**Accessibilité (WCAG 2.2 AA)**
- Le contrôle axe doit passer sans violation.
- Chaque action icône seule a un `text` (lu par les lecteurs d'écran).
- Un conteneur avec `role="img"` ne contient jamais d'élément interactif.
- Contraste : textes 4,5 pour 1, composants d'interface 3 pour 1.

**Carte**
- La carte ArcGIS n'est pas branchée ici (accès via le SITG). Utiliser le pattern `carte()` :
  fond neutre et vrais contrôles Calcite par-dessus.

## Contrôles

```
npm run lint:calcite      # balises et attributs Calcite valides et non dépréciés
npm run build-storybook   # le Storybook se construit
npm run check             # capture + audit axe de chaque story (rapports/)
```

## Pièges connus

- `calcite-action-bar expanded` ne déplie pas les libellés à l'ouverture : ajouter `text-enabled`
  sur chaque `calcite-action`.
- `calcite-input-number` : ses flèches internes déclenchent une alerte axe (`aria-hidden-focus`).
  Utiliser `number-button-type="none"`.
- `calcite-notice width="full"` dans un panneau avec marge déborde : laisser la largeur par défaut.
- Compilation : la cible CSS est fixée dans `.storybook/main.js` (`light-dark()` de Calcite).
  Ne pas la retirer.
