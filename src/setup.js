// Point d'entrée commun : charge Calcite (depuis npm), la police Roboto, les tokens GE,
// le thème GE de Calcite et la coque ge.ch. Importé par .storybook/preview.js.
// Une app réelle importerait ce même fichier.

import { defineCustomElements } from "@esri/calcite-components/loader";
import { setAssetPath } from "@esri/calcite-components";
import "@esri/calcite-components/main.css";

import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";

import "./theme/ge-primitives.css";
import "./theme/ge-light.css";
import "./theme/ge-calcite.css";
import "./patterns/ge-base.css";

// Icônes et traductions de Calcite : servies localement (copiées par .storybook/main.js),
// pour fonctionner sans CDN externe.
// Langue : Calcite traduit ses libellés internes (ex. « Réduire ») selon lang.
document.documentElement.lang = "fr";
setAssetPath(new URL("calcite/", window.location.href).href);
defineCustomElements();

// Coque ge.ch : web components officiels de l'État (header et footer).
// Hors réseau, la coque affiche une version de repli (voir patterns/ge-base.css).
const GE_COMPONENTS = [
  "https://static.rec.etat-ge.ch/webcomponents/ge-header/latest/ge-header.js",
  "https://static.rec.etat-ge.ch/webcomponents/ge-footer/latest/ge-footer.js",
];
for (const src of GE_COMPONENTS) {
  if (!document.querySelector(`script[src="${src}"]`)) {
    const s = document.createElement("script");
    s.type = "module";
    s.src = src;
    document.head.appendChild(s);
  }
}
