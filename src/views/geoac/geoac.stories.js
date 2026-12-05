import { html } from "lit";
import { coque } from "../../patterns/coque.js";
import { cadreApp } from "../../patterns/cadre-app.js";
import { etape } from "../../patterns/etape.js";
import { carte } from "../../patterns/carte.js";
import { TITRE, CONSIGNE_POINT, POINT, PROJET, CONTRAINTES } from "./donnees.js";

export default {
  title: "Vues/GeoAC",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Géoanalyse des autorisations de construire (app sur mesure). Vues de référence refaites en Calcite à partir des maquettes du kit Figma « Applications sur mesure ».",
      },
    },
  },
};

/** Panneau « Projet » : en-tête avec aide et fermeture, étapes, actions en pied. */
function panneauProjet({ etapes, pied }) {
  return html`
    <calcite-panel heading="Projet">
      <calcite-action slot="header-actions-end" text="Aide" icon="question"></calcite-action>
      <calcite-action slot="header-actions-end" text="Fermer le panneau" icon="x"></calcite-action>
      ${etapes}
      <div slot="footer" class="ge-pied-panneau">${pied}</div>
    </calcite-panel>
  `;
}

/** 1 - Arrivée : rien n'est encore saisi ; l'usager doit placer le point d'analyse. */
export const Arrivee = {
  name: "1 - Arrivée",
  render: () =>
    coque({
      titre: TITRE,
      contenu: cadreApp({
        panneau: panneauProjet({
          etapes: html`
            ${etape({
              titre: "Point d’analyse",
              etat: "a-faire",
              contenu: html`<p class="ge-texte-aide">
                Cliquez sur la carte pour placer le point, ou cherchez d’abord une adresse ou une parcelle.
              </p>`,
            })}
            ${etape({
              titre: "Opération(s) et ouvrage(s)",
              etat: "inactif",
              description: "Type d’opération et ouvrage concerné",
            })}
          `,
          pied: html`<calcite-button width="full" disabled>Analyser</calcite-button>`,
        }),
        carte: carte({
          consigne: CONSIGNE_POINT,
          description: "Carte de la zone d’étude. Aucun point d’analyse placé.",
        }),
      }),
    }),
};

/** 4 - Analyse terminée : étapes faites, résultat, actions suivantes. */
export const AnalyseTerminee = {
  name: "4 - Analyse terminée",
  render: () =>
    coque({
      titre: TITRE,
      contenu: cadreApp({
        panneau: panneauProjet({
          etapes: html`
            ${etape({ titre: "Point d’analyse", etat: "fait", description: `Point placé · ${PROJET.lieu}` })}
            ${etape({
              titre: "Opération(s) et ouvrage(s)",
              etat: "fait",
              description: `${PROJET.operation} · ${PROJET.ouvrage}`,
            })}
            <calcite-notice open kind="success" icon="check-circle">
              <span slot="title">Analyse terminée</span>
              <span slot="message">
                ${CONTRAINTES.length} contraintes concernent votre projet. Complétez si besoin les thèmes et
                annotations, puis générez le rapport.
              </span>
            </calcite-notice>
          `,
          pied: html`
            <calcite-button width="full" kind="brand">Générer le rapport</calcite-button>
            <calcite-button width="full" appearance="transparent" kind="brand">Nouvelle analyse</calcite-button>
          `,
        }),
        carte: carte({
          point: POINT,
          reperes: CONTRAINTES,
          legende: `Contraintes relevées (${CONTRAINTES.length})`,
          description: `Carte de la zone d’étude avec le point d’analyse et ${CONTRAINTES.length} contraintes numérotées.`,
        }),
      }),
    }),
};
