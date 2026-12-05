import { html } from "lit";
import ecusson from "../assets/ge-ecusson.png";
import logoRepublique from "../assets/ge-logo-republique.png";

/** Liens du pied de page, identiques à ge.ch. */
export const LIENS_PIED = [
  { label: "Contact", href: "https://www.ge.ch/c/footer-ge-aide" },
  { label: "Accessibilité", href: "https://www.ge.ch/c/footer-ge-accessibilite" },
  { label: "Politique de confidentialité", href: "https://www.ge.ch/c/footer-ge-confidentialite" },
  { label: "Conditions générales", href: "https://www.ge.ch/c/footer-ge-cgu" },
];

/** Header ge.ch : lien d'évitement, écusson + « ge.ch », Connexion / Recherche / Menu. */
export function enTeteGe({ connexion = "Connexion" } = {}) {
  return html`
    <a class="ge-evitement" href="#contenu">Aller au contenu principal</a>
    <header class="ge-entete">
      <a class="ge-entete__marque" href="https://www.ge.ch/" title="République et canton de Genève">
        <img src=${ecusson} alt="Ecusson du canton de Genève" width="28" height="45" />
        <span class="ge-masque">République et canton de Genève</span>
        <span class="ge-entete__site">ge.ch</span>
      </a>
    </header>
  `;
}

/** Footer ge.ch : liens du pied de page, logo République et canton de Genève. */
export function piedGe() {
  return html`
    <footer class="ge-pied">
      <nav aria-labelledby="ge-pied-titre">
        <h2 id="ge-pied-titre" class="ge-masque">Menu du pied de page</h2>
        <ul class="ge-pied__liens">
          ${LIENS_PIED.map((l) => html`<li><a href=${l.href}>${l.label}</a></li>`)}
        </ul>
      </nav>
      <img class="ge-pied__logo" src=${logoRepublique} alt="République et canton de Genève" width="72" height="54" />
    </footer>
  `;
}

/**
 * Coque de page ge.ch : header, fil d'Ariane, titre de page, contenu, footer (repris de ge.ch).
 * La zone app (contenu) est en pleine largeur, avec la marge latérale de la page.
 *
 * @param {object} o
 * @param {string} o.titre        Titre de la page (h1), aussi dernier élément du fil d'Ariane.
 * @param {{label: string, href: string}[]} [o.ariane] Niveaux du fil d'Ariane avant le titre.
 * @param {string} [o.connexion]  Libellé du lien de compte (« Connexion », ou « Mon compte » une fois connecté).
 * @param {unknown} o.contenu     Contenu de la page (template lit).
 */
export function coque({ titre, ariane = [{ label: "Accueil", href: "https://www.ge.ch/" }], connexion, contenu }) {
  return html`
    <div class="ge-page">
      ${enTeteGe({ connexion })}
      <main class="ge-page__main" id="contenu" tabindex="-1">
        <nav class="ge-ariane" aria-label="Fil d’Ariane">
          <ol>
            ${ariane.map((n) => html`<li><a href=${n.href}>${n.label}</a></li>`)}
            <li aria-current="page">${titre}</li>
          </ol>
        </nav>
        <h1 class="ge-titre-page">${titre}</h1>
        ${contenu}
      </main>
      ${piedGe()}
    </div>
  `;
}
