import { html } from "lit";

/** Outils de la barre d'actions verticale d'une app cartographique GE. */
export const OUTILS_PAR_DEFAUT = [
  { id: "projet", label: "Projet", icon: "pin" },
  { id: "themes", label: "Thèmes", icon: "layers" },
  { id: "annotations", label: "Annotations", icon: "annotate-tool" },
  { id: "rapport", label: "Rapport", icon: "table" },
];

/**
 * Cadre d'app cartographique GE (app sur mesure) :
 * barre de recherche et de partage, barre d'actions verticale, panneau, carte.
 *
 * @param {object} o
 * @param {string} [o.recherche]  Placeholder du champ de recherche (null pour masquer).
 * @param {{id:string,label:string,icon:string}[]} [o.outils] Actions de la barre verticale.
 * @param {string} [o.outilActif] id de l'action active (son panneau est ouvert).
 * @param {unknown} o.panneau     Panneau ouvert (template lit, en général un calcite-panel).
 * @param {unknown} o.carte       Contenu de la zone carte (voir patterns/carte.js).
 * @param {number} [o.hauteur]    Hauteur de la zone app en px (620 par défaut).
 */
export function cadreApp({
  recherche = "Adresse, parcelle, commune, n° d’autorisation…",
  outils = OUTILS_PAR_DEFAUT,
  outilActif = "projet",
  panneau,
  carte,
  hauteur = 620,
}) {
  return html`
    <section class="ge-app" aria-label="Application">
      <div class="ge-app__barre">
        ${recherche === null
          ? html`<span></span>`
          : html`<calcite-input-text
              class="ge-app__recherche"
              icon="search"
              clearable
              placeholder=${recherche}
              label="Rechercher sur la carte"
            ></calcite-input-text>`}
        <calcite-dropdown placement="bottom-end">
          <calcite-button slot="trigger" appearance="transparent" kind="brand" icon-end="chevron-down">
            Enregistrer et partager
          </calcite-button>
          <calcite-dropdown-group>
            <calcite-dropdown-item icon-start="save">Enregistrer le projet</calcite-dropdown-item>
            <calcite-dropdown-item icon-start="share">Copier le lien de partage</calcite-dropdown-item>
          </calcite-dropdown-group>
        </calcite-dropdown>
      </div>
      <div class="ge-app__corps" style="--ge-app-hauteur: ${hauteur}px">
        <calcite-shell>
          <calcite-shell-panel slot="panel-start" display-mode="dock" width="m">
            <calcite-action-bar slot="action-bar" expanded>
              ${/* text-enabled : nécessaire à l'ouverture, expanded ne se propage qu'au clic sur « Réduire ». */ ""}
              ${outils.map(
                (o) =>
                  html`<calcite-action text=${o.label} icon=${o.icon} text-enabled ?active=${o.id === outilActif}></calcite-action>`,
              )}
            </calcite-action-bar>
            ${panneau}
          </calcite-shell-panel>
          ${carte}
        </calcite-shell>
      </div>
    </section>
  `;
}
