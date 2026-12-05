// Contrôle de toutes les stories : capture d'écran + audit d'accessibilité (axe, WCAG 2.2 AA).
// Usage : npm run build-storybook && npm run check
// Résultat : rapports/<story>.png et rapports/rapport.md ; code de sortie 1 s'il y a des violations.
import { createServer } from "node:http";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { extname, join } from "node:path";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";

const ROOT = "storybook-static";
const OUT = "rapports";
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".png": "image/png" };

const server = createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, "http://x").pathname);
  try {
    const body = await readFile(join(ROOT, path === "/" ? "index.html" : path));
    res.writeHead(200, { "content-type": TYPES[extname(path)] || "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404).end();
  }
}).listen(0);
const base = `http://localhost:${server.address().port}`;

const index = JSON.parse(await readFile(join(ROOT, "index.json"), "utf8"));
const stories = Object.values(index.entries).filter((e) => e.type === "story");

await mkdir(OUT, { recursive: true });
// CHROMIUM_PATH : navigateur déjà installé (sinon : npx playwright install chromium).
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
const page = await context.newPage();
const lignes = ["# Contrôle des stories", "", "| Story | Violations axe | Capture |", "|---|---|---|"];
let total = 0;

for (const s of stories) {
  await page.goto(`${base}/iframe.html?id=${s.id}&viewMode=story`, { waitUntil: "networkidle" });
  await page.waitForTimeout(800); // rendu des composants Calcite
  const fichier = `${s.id}.png`;
  await page.screenshot({ path: join(OUT, fichier), fullPage: true });
  const axe = await new AxeBuilder({ page })
    .include("#storybook-root")
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  total += axe.violations.length;
  const detail = axe.violations.map((v) => `${v.id} (${v.nodes.length})`).join(", ") || "aucune";
  lignes.push(`| ${s.title} / ${s.name} | ${detail} | ${fichier} |`);
  console.log(`${axe.violations.length ? "✗" : "✓"} ${s.title} / ${s.name} : ${detail}`);
}

await browser.close();
server.close();
await writeFile(join(OUT, "rapport.md"), lignes.join("\n") + "\n");
console.log(`\n${stories.length} stories, ${total} violation(s). Rapport : ${OUT}/rapport.md`);
process.exit(total ? 1 : 0);
