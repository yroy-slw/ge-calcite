import { html } from "lit";
import { cadreApp } from "./cadre-app.js";
import { carte } from "./carte.js";
import { etape } from "./etape.js";

export default {
  title: "Patterns/Cadre d’app cartographique",
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component:
          "Zone app : recherche et partage en haut, barre d’actions verticale (calcite-action-bar), panneau (calcite-panel), carte. Gabarit des apps sur mesure, zones de panneau configurables.",
      },
    },
  },
};

export const Gabarit = {
  render: () =>
    cadreApp({
      panneau: html`<calcite-panel heading="{Titre du panneau}">
        ${etape({ titre: "A - {Catégorie}", etat: "a-faire", contenu: html`<p class="ge-texte-aide">Liste fermée, choix unique.</p>` })}
        ${etape({ titre: "B - {Paramètres métier}", etat: "inactif", description: "0 à n champs" })}
        ${etape({ titre: "C - {Géométrie}", etat: "inactif", description: "Point, périmètre ou multiple" })}
        ${etape({ titre: "D - {Sélection}", etat: "inactif", description: "Objets placés sur la carte" })}
        <calcite-button slot="footer" width="full" disabled>{Action principale}</calcite-button>
      </calcite-panel>`,
      carte: carte({ description: "Carte de la zone d’étude." }),
    }),
};
