import { html } from "lit";

/**
 * Coque de page ge.ch : header officiel, fil d'Ariane, titre de page, contenu, footer officiel.
 * La zone app (contenu) est en pleine largeur, avec la marge latérale de la page.
 *
 * @param {object} o
 * @param {string} o.titre        Titre de la page (h1), aussi dernier élément du fil d'Ariane.
 * @param {{label: string, href: string}[]} [o.ariane] Niveaux du fil d'Ariane avant le titre.
 * @param {unknown} o.contenu     Contenu de la page (template lit).
 */
export function coque({ titre, ariane = [{ label: "Accueil", href: "#" }], contenu }) {
  return html`
    <div class="ge-page">
      <ge-header-public .fullWidth=${true} .showLogin=${true} .loginLabel=${"Mon compte"} .loginUrl=${"#"}>
        <div class="ge-repli" aria-hidden="true">ge.ch</div>
      </ge-header-public>
      <main class="ge-page__main" id="contenu">
        <nav class="ge-ariane" aria-label="Fil d’Ariane">
          <ol>
            ${ariane.map((n) => html`<li><a href=${n.href}>${n.label}</a></li>`)}
            <li aria-current="page">${titre}</li>
          </ol>
        </nav>
        <h1 class="ge-titre-page">${titre}</h1>
        ${contenu}
      </main>
      <ge-footer .fullWidth=${true} .locale=${"fr"} .contactLink=${"#"} .accessibilityLink=${"#"} .privacyLink=${"#"} .termsLink=${"#"}>
        <div class="ge-repli" aria-hidden="true">
          <span>Contact</span><span>Accessibilité</span><span>Politique de confidentialité</span><span>Conditions générales</span>
        </div>
      </ge-footer>
    </div>
  `;
}
