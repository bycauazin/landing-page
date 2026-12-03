// Gera a imagem de prévia de link (og:image) do portfólio: public/og-image.png, 1200x630.
// Uso: node brand/make-og-image.mjs [--chrome "caminho/do/chrome"] [--out public/og-image.png] [--html arquivo.html]
// Monta um HTML com a foto, a logo e o nome, e tira um print com o Chrome em modo headless.
// As fontes (Geist e Major Mono Display) são baixadas do Google Fonts e embutidas no HTML,
// para estarem carregadas antes do print. O circuito usa uma semente fixa: sai sempre igual.
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import sharp from "sharp";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const get = (name) => { const i = args.indexOf(`--${name}`); return i >= 0 ? args[i + 1] : undefined; };
const out = resolve(root, get("out") ?? "public/og-image.png");

const W = 1200;
const H = 630;
const photoWidth = 550;
const C = { navy: "#0B2E43", ice: "#E4F0F6", orange: "#FF4F31" };

// ---------- fontes ----------
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36";
async function inlineFont(family) {
  const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family}&display=block`, { headers: { "User-Agent": UA } })).text();
  // cada bloco vem como "/* latin */ @font-face {...}"; fica só o "latin" (o texto não usa outros alfabetos)
  const all = [...css.matchAll(/(?:\/\*\s*([^*]+?)\s*\*\/\s*)?(@font-face\s*\{[^}]+\})/g)];
  const latin = all.filter((m) => m[1] === "latin");
  let result = "";
  for (const [, , block] of latin.length ? latin : all) {
    const url = block.match(/url\((https:[^)]+)\)/)[1];
    const data = Buffer.from(await (await fetch(url)).arrayBuffer()).toString("base64");
    result += block.replace(url, `data:font/woff2;base64,${data}`) + "\n";
  }
  if (!result) throw new Error(`Fonte não encontrada no Google Fonts: ${family}`);
  return result;
}

// ---------- circuito (mesmo desenho do site: grade de 30 px, retas e dobras de 45°) ----------
function circuit(x0, y0, w, h) {
  let seed = 42;
  const rand = () => ((seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296);
  const CELL = 30;
  const DIRS = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
  const cols = Math.floor(w / CELL) + 1;
  const rows = Math.floor(h / CELL) + 1;
  const used = new Uint8Array(cols * rows);
  const target = Math.round((cols * rows) / 11);
  let lines = "";
  let dots = "";
  let count = 0;
  for (let attempts = 0; count < target && attempts < target * 8; attempts++) {
    let cx = Math.floor(rand() * cols);
    let cy = Math.floor(rand() * rows);
    if (used[cy * cols + cx]) continue;
    let dir = Math.floor(rand() * 4) * 2;
    const steps = 3 + Math.floor(rand() * 8);
    const pts = [[cx, cy]];
    used[cy * cols + cx] = 1;
    for (let s = 0; s < steps; s++) {
      if (s > 0 && rand() < 0.28) dir = (dir + (rand() < 0.5 ? 1 : 7)) % 8;
      const nx = cx + DIRS[dir][0];
      const ny = cy + DIRS[dir][1];
      if (nx < 0 || ny < 0 || nx >= cols || ny >= rows || used[ny * cols + nx]) break;
      used[ny * cols + nx] = 1;
      cx = nx;
      cy = ny;
      pts.push([cx, cy]);
    }
    if (pts.length < 3) continue;
    count++;
    const p = pts.map(([px, py]) => [x0 + px * CELL, y0 + py * CELL]);
    lines += `<polyline points="${p.map((q) => q.join(",")).join(" ")}"/>`;
    dots += `<circle cx="${p[0][0]}" cy="${p[0][1]}" r="1.8" class="s"/><circle cx="${p.at(-1)[0]}" cy="${p.at(-1)[1]}" r="3.4" class="e"/>`;
  }
  return `<svg class="circuit" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
    <defs><linearGradient id="fade" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.35" stop-color="#fff" stop-opacity="1"/></linearGradient>
    <mask id="m"><rect x="${x0}" y="0" width="${w}" height="${H}" fill="url(#fade)"/></mask></defs>
    <g mask="url(#m)" fill="none" stroke="${C.ice}" stroke-opacity="0.08" stroke-width="1.2" stroke-linejoin="round">${lines}${dots}</g>
  </svg>`;
}

// ---------- HTML ----------
const b64 = (file) => readFileSync(join(root, file)).toString("base64");
const photoFile = join(root, "public/foto-perfil.jpg");
const { mediaType } = await sharp(photoFile).metadata();
const photo = `data:${mediaType};base64,${readFileSync(photoFile).toString("base64")}`;
const logo = `data:image/svg+xml;base64,${b64("public/logo-sticker.svg")}`;
const fonts = (await inlineFont("Geist:wght@500;600")) + (await inlineFont("Major+Mono+Display"));

const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
${fonts}
* { margin: 0; box-sizing: border-box; }
html, body { width: ${W}px; height: ${H}px; overflow: hidden; }
body { background: ${C.navy}; color: ${C.ice}; font-family: Geist, sans-serif; position: relative; }
.circuit { position: absolute; inset: 0; }
.photo { position: absolute; inset: 0 auto 0 0; width: ${photoWidth}px; overflow: hidden;
  border-right: 4px solid ${C.orange}; }
.photo img { position: absolute; width: 121%; height: 100%; left: -10%;
  object-fit: cover; object-position: center 44%; }
.text { position: absolute; inset: 0 0 0 ${photoWidth}px; display: flex;
  flex-direction: column; justify-content: center; }
.identity { padding: 0 36px; text-align: center; }
.brand { display: flex; flex-direction: column; align-items: center; gap: 16px; }
.logo { height: 280px; width: auto; }
.signature { font-family: "Major Mono Display", monospace; font-size: 51px; line-height: 1.15;
  -webkit-text-stroke: 0.035em currentColor; paint-order: stroke fill; }
.signature .by { color: ${C.orange}; }
.signature .tag { opacity: 0.6; }
.role { font-size: 31px; font-weight: 600; line-height: 1.12; margin-top: 24px; }
.summary { margin-top: 28px; padding: 23px 36px; background: #16435C; text-align: center;
  border-block: 1px solid #316079; font-size: 24px; font-weight: 500; }
.summary span { color: #FF8B75; margin: 0 7px; }
</style></head><body>
${circuit(photoWidth, 0, W - photoWidth, H)}
<div class="photo"><img src="${photo}" alt=""></div>
<div class="text">
  <div class="identity">
    <div class="brand">
      <img class="logo" src="${logo}" alt="">
      <div class="signature"><span class="tag">&lt;</span><span class="by">by</span>cauãzin<span class="tag">/&gt;</span></div>
    </div>
    <div class="role">Desenvolvedor full-stack &amp; instrutor</div>
  </div>
  <div class="summary">Sistemas web <span>·</span> Automação <span>·</span> Dados</div>
</div>
</body></html>`;

// ---------- print com o Chrome ----------
const candidates = [
  get("chrome"),
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);
const chrome = candidates.find((p) => existsSync(p));
if (!chrome) {
  console.error("Chrome não encontrado. Passe --chrome \"caminho\" ou defina CHROME_PATH.");
  process.exit(1);
}

const dir = mkdtempSync(join(tmpdir(), "og-image-"));
try {
  const page = join(dir, "og.html");
  const shot = join(dir, "og.png");
  writeFileSync(page, html);
  if (get("html")) writeFileSync(resolve(get("html")), html);
  execFileSync(chrome, [
    "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
    `--window-size=${W},${H}`, "--virtual-time-budget=5000", `--user-data-dir=${join(dir, "profile")}`,
    `--screenshot=${shot}`, pathToFileURL(page).href,
  ], { stdio: "ignore" });
  // garante 1200x630 exatos e comprime
  await sharp(shot).resize(W, H, { fit: "cover", position: "left top" }).png({ compressionLevel: 9 }).toFile(out);
  console.log(`og:image gerada: ${out}`);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
