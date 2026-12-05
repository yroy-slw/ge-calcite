import { html, svg } from "lit";

/**
 * Zone carte. Dans ce Storybook, la carte ArcGIS (widget arcgis-map, accès via le SITG)
 * est remplacée par un fond neutre ; les contrôles par-dessus sont de vrais composants Calcite.
 *
 * Coordonnées des éléments posés sur la carte : en % de la zone (x de gauche, y du haut).
 *
 * @param {object} o
 * @param {string} [o.consigne]  Notice de consigne en haut de la carte.
 * @param {boolean} [o.zone]     Affiche la zone d'étude (polygone).
 * @param {{x:number,y:number}} [o.point]  Point d'analyse.
 * @param {{n:number,x:number,y:number,label:string}[]} [o.reperes] Repères numérotés.
 * @param {string} [o.legende]   Titre de la légende des repères.
 * @param {string} o.description Description de la carte pour les lecteurs d'écran.
 */
export function carte({ consigne, zone = true, point, reperes = [], legende, description }) {
  return html`
    <div class="ge-carte">
      <div class="ge-carte__fond" role="img" aria-label=${description}></div>
      ${zone
        ? svg`<svg class="ge-carte__fond" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <polygon points="30,4 48,8 63,16 80,27 90,36 84,50 76,60 58,63 40,68 22,76 12,79 16,62 24,48 34,34 28,20"
              fill="var(--md-ref-palette-primary-90)" fill-opacity="0.6"
              stroke="var(--md-ref-palette-primary-50)" stroke-width="0.4" vector-effect="non-scaling-stroke"/>
          </svg>`
        : ""}
      ${point ? html`<span class="ge-point" style="left:${point.x}%;top:${point.y}%" aria-hidden="true"></span>` : ""}
      ${reperes.map(
        (r) => html`<span class="ge-repere" style="left:${r.x}%;top:${r.y}%" title=${r.label}>${r.n}</span>`,
      )}

      <calcite-action-pad class="ge-carte__outils-gauche" layout="vertical" expand-disabled>
        <calcite-action-group>
          <calcite-action text="Vue par défaut" icon="home"></calcite-action>
          <calcite-action text="Ma position" icon="gps-on"></calcite-action>
        </calcite-action-group>
        <calcite-action-group>
          <calcite-action text="Zoom avant" icon="plus"></calcite-action>
          <calcite-action text="Zoom arrière" icon="minus"></calcite-action>
        </calcite-action-group>
      </calcite-action-pad>

      <calcite-action-pad class="ge-carte__outils-droite" layout="vertical" expand-disabled>
        <calcite-action text="Plein écran" icon="full-screen"></calcite-action>
        <calcite-action text="Fonds de plan" icon="basemap"></calcite-action>
        <calcite-action text="Comparer" icon="compare"></calcite-action>
      </calcite-action-pad>

      ${consigne
        ? html`<calcite-notice class="ge-carte__consigne" open kind="info" icon="lightbulb" scale="s">
            <span slot="message">${consigne}</span>
          </calcite-notice>`
        : ""}

      ${legende
        ? html`<div class="ge-carte__legende">
            <strong>${legende}</strong>
            <span class="ge-repere ge-repere--legende" aria-hidden="true"></span>Contrainte numérotée · voir le rapport
          </div>`
        : ""}

      <span class="ge-carte__mention">Carte ArcGIS non branchée (démonstration)</span>
    </div>
  `;
}
