import { html } from "lit";
import { coque } from "./coque.js";

export default {
  title: "Patterns/Coque ge.ch",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component:
          "Coque de page des apps sur mesure : header et footer officiels (web components ge.ch), fil d’Ariane, titre de page, zone app en pleine largeur.",
      },
    },
  },
};

export const Defaut = {
  name: "Par défaut",
  render: () =>
    coque({
      titre: "{Nom de l’application}",
      contenu: html`<div class="ge-app" style="height:320px;display:grid;place-items:center">Zone app</div>`,
    }),
};
