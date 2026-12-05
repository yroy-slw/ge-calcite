import { html } from "lit";

/** État vide : rien à afficher pour l'instant, avec l'action qui débloque. */
export function etatVide({ titre, message, action }) {
  return html`<div class="ge-etat">
    <calcite-icon icon="information" scale="l" aria-hidden="true"></calcite-icon>
    <h2>${titre}</h2>
    <p>${message}</p>
    ${action ? html`<calcite-button appearance="outline" kind="brand">${action}</calcite-button>` : ""}
  </div>`;
}

/** Erreur bloquante : ce qui s'est passé, et comment réessayer. */
export function etatErreur({ titre, message, action = "Réessayer" }) {
  return html`<div class="ge-etat" role="alert">
    <calcite-icon icon="exclamation-mark-triangle" scale="l" aria-hidden="true"></calcite-icon>
    <h2>${titre}</h2>
    <p>${message}</p>
    <calcite-button appearance="outline" kind="brand" icon-start="refresh">${action}</calcite-button>
  </div>`;
}

/** Chargement : indicateur Calcite avec libellé. */
export function etatChargement({ message }) {
  return html`<div class="ge-etat">
    <calcite-loader label=${message} text=${message}></calcite-loader>
  </div>`;
}
