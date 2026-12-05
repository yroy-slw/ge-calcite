import { html } from "lit";

export default {
  title: "Fondations/Thème GE",
  parameters: {
    docs: {
      description: {
        component:
          "Calcite avec le thème GE (src/theme/ge-calcite.css) : couleurs, police Roboto et arrondis branchés sur les tokens GE-DESIGN. Aucun composant n'est redessiné.",
      },
    },
  },
};

const COULEURS = [
  ["--calcite-color-brand", "Marque (GE primary-40)"],
  ["--calcite-color-brand-hover", "Marque, survol"],
  ["--calcite-color-background", "Fond de page"],
  ["--calcite-color-foreground-1", "Surface"],
  ["--calcite-color-foreground-2", "Surface basse"],
  ["--calcite-color-text-1", "Texte principal"],
  ["--calcite-color-text-2", "Texte secondaire"],
  ["--calcite-color-border-input", "Contour des champs"],
  ["--calcite-color-status-success", "Succès"],
  ["--calcite-color-status-warning", "Avertissement"],
  ["--calcite-color-status-danger", "Erreur"],
];

export const Couleurs = {
  render: () => html`
    <ul style="display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:16px;padding:0;margin:0;list-style:none">
      ${COULEURS.map(
        ([v, label]) => html`<li>
          <div style="height:56px;border-radius:var(--md-sys-shape-corner-small);border:1px solid var(--md-sys-color-outline-variant);background:var(${v})"></div>
          <p style="margin:8px 0 0;font-size:14px">${label}</p>
          <code style="font-size:12px;color:var(--md-sys-color-on-surface-variant)">${v}</code>
        </li>`,
      )}
    </ul>
  `,
};

export const Boutons = {
  render: () => html`
    <div style="display:flex;flex-wrap:wrap;gap:12px;align-items:center">
      <calcite-button kind="brand">Principal</calcite-button>
      <calcite-button kind="brand" appearance="outline">Secondaire</calcite-button>
      <calcite-button kind="brand" appearance="transparent">Tertiaire</calcite-button>
      <calcite-button kind="neutral">Neutre</calcite-button>
      <calcite-button kind="danger">Supprimer</calcite-button>
      <calcite-button disabled>Désactivé</calcite-button>
    </div>
  `,
};

export const Notices = {
  render: () => html`
    <div style="display:flex;flex-direction:column;gap:12px;max-width:560px">
      ${[
        ["info", "information", "Information", "Message d’information."],
        ["success", "check-circle", "Opération réussie", "Message de confirmation."],
        ["warning", "exclamation-mark-triangle", "Attention", "Message d’avertissement."],
        ["danger", "exclamation-mark-triangle", "Erreur", "Ce qui s’est passé et comment corriger."],
      ].map(
        ([kind, icon, titre, message]) => html`<calcite-notice open kind=${kind} icon=${icon} width="full">
          <span slot="title">${titre}</span><span slot="message">${message}</span>
        </calcite-notice>`,
      )}
    </div>
  `,
};
