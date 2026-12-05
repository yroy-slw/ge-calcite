import { html } from "lit";

/**
 * Étape d'un parcours dans un panneau (calcite-block).
 * États : "a-faire" (cercle, ouverte), "fait" (coche, fermée, résumé en description),
 * "inactif" (grisée tant que l'étape précédente n'est pas faite).
 *
 * @param {object} o
 * @param {string} o.titre
 * @param {"a-faire"|"fait"|"inactif"} o.etat
 * @param {string} [o.description] Résumé (étape faite) ou indication (étape inactive).
 * @param {unknown} [o.contenu]     Contenu de l'étape ouverte.
 */
export function etape({ titre, etat, description, contenu }) {
  const icone = etat === "fait" ? "check-circle" : "circle";
  return html`
    <calcite-block
      heading=${titre}
      description=${description ?? ""}
      icon-start=${icone}
      expandable
      ?expanded=${etat === "a-faire"}
      ?disabled=${etat === "inactif"}
    >
      ${contenu ?? ""}
    </calcite-block>
  `;
}
