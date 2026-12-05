import { html } from "lit";

export default {
  title: "Patterns/Formulaire et validation",
  parameters: {
    docs: {
      description: {
        component:
          "Validation native de Calcite : status=\"invalid\" et validation-message sur le champ, résumé des erreurs en notice. Le bouton principal reste actif : il déclenche la validation.",
      },
    },
  },
};

export const AvecErreurs = {
  name: "Avec erreurs",
  render: () => html`
    <form class="ge-formulaire" novalidate>
      <calcite-notice open kind="danger" icon="exclamation-mark-triangle" width="full">
        <span slot="title">2 champs à corriger</span>
        <span slot="message">Corrigez les champs signalés, puis relancez l’analyse.</span>
      </calcite-notice>
      <calcite-label>
        Type d’opération
        <calcite-select status="invalid" validation-message="Choisissez un type d’opération." validation-icon>
          <calcite-option value="" selected>Choisir…</calcite-option>
          <calcite-option value="1">{Opération 1}</calcite-option>
          <calcite-option value="2">{Opération 2}</calcite-option>
        </calcite-select>
      </calcite-label>
      <calcite-label>
        Surface (m²)
        <calcite-input-number status="invalid" value="-12" min="0" number-button-type="none" validation-message="La surface doit être positive." validation-icon></calcite-input-number>
      </calcite-label>
      <calcite-label>
        Référence du dossier (facultatif)
        <calcite-input-text placeholder="Ex. DD 123456"></calcite-input-text>
      </calcite-label>
      <calcite-button type="submit" kind="brand">Analyser</calcite-button>
    </form>
  `,
};
