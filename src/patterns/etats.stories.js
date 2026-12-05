import { html } from "lit";
import { etatVide, etatErreur, etatChargement } from "./etats.js";

export default {
  title: "Patterns/États",
  decorators: [(story) => html`<calcite-panel heading="{Titre du panneau}" style="width:360px;height:420px">${story()}</calcite-panel>`],
};

export const Vide = {
  render: () =>
    etatVide({ titre: "Aucun résultat", message: "Aucun objet ne correspond à ces critères. Modifiez la recherche ou les filtres.", action: "Réinitialiser les filtres" }),
};

export const Erreur = {
  render: () =>
    etatErreur({ titre: "Analyse impossible", message: "Le service d’analyse ne répond pas. Vos saisies sont conservées." }),
};

export const Chargement = {
  render: () => etatChargement({ message: "Analyse en cours…" }),
};
