// Vérifie l'usage de Calcite dans src/ contre la documentation de la version installée
// (node_modules/@esri/calcite-components/dist/docs/docs.json) :
// balise inconnue, attribut inconnu, attribut déprécié. Code de sortie 1 en cas d'erreur.
import { readFile, readdir } from "node:fs/promises";
import { join } from "node:path";

const docs = JSON.parse(await readFile("node_modules/@esri/calcite-components/dist/docs/docs.json", "utf8"));
const comps = new Map();
for (const c of docs.components) {
  const attrs = new Map();
  for (const p of c.props ?? []) if (p.attr) attrs.set(p.attr, p.deprecation || null);
  comps.set(c.tag, attrs);
}

const GLOBAUX = new Set(["class", "style", "slot", "id", "title", "role", "hidden", "tabindex", "lang", "dir", "part", "name"]);

async function fichiers(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await fichiers(p)));
    else if (p.endsWith(".js")) out.push(p);
  }
  return out;
}

let erreurs = 0, avertissements = 0;
for (const f of await fichiers("src")) {
  const src = await readFile(f, "utf8");
  for (const m of src.matchAll(/<(calcite-[a-z-]+)((?:[^>"]|"[^"]*")*)>/g)) {
    const [, tag, corps] = m;
    const ligne = src.slice(0, m.index).split("\n").length;
    const attrs = comps.get(tag);
    if (!attrs) { console.log(`✗ ${f}:${ligne} balise inconnue <${tag}>`); erreurs++; continue; }
    const sansExpr = corps.replace(/\$\{[^}]*\}/g, "X").replace(/"[^"]*"/g, '""');
    for (const a of sansExpr.matchAll(/(?:^|\s)([?]?)([a-z][a-z0-9-]*)(?==|\s|$)/g)) {
      const nom = a[2];
      if (GLOBAUX.has(nom) || nom.startsWith("aria-") || nom.startsWith("data-")) continue;
      if (!attrs.has(nom)) { console.log(`✗ ${f}:${ligne} <${tag}> attribut inconnu « ${nom} »`); erreurs++; }
      else if (attrs.get(nom)) { console.log(`⚠ ${f}:${ligne} <${tag}> « ${nom} » déprécié : ${attrs.get(nom)}`); avertissements++; }
    }
  }
}
console.log(`\nCalcite : ${erreurs} erreur(s), ${avertissements} attribut(s) déprécié(s).`);
process.exit(erreurs || avertissements ? 1 : 0);
