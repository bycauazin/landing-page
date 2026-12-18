"use client";

import { useEffect, useRef, useState } from "react";
import { onIntroReveal } from "./intro-script";
import styles from "./hero-notebook.module.css";

/*
 * Notebook 3D do topo da home (three.js, carregado só no navegador com import()).
 * - Entra uma vez: cai do alto e abre a tampa, mostrando a foto na tela. Espera a cortina da abertura (site-intro.js).
 * - Computador: inclina para o lado do mouse. Celular: balança de leve sozinho.
 * - Rolagem: ao passar de certos pontos, sai do lugar da foto (`anchor`) e voa girando até as paradas (`dock`).
 *   O voo tem tempo próprio (não fica preso à rolagem): começa e termina sozinho; rolar para cima faz a volta.
 * - Leve: só desenha enquanto aparece e com a aba visível; resolução limitada (1,75 computador, 1,25 celular);
 *   30 quadros por segundo no celular; sem sombra em tempo real.
 * - Visual padrão "desenho": traço fino (EdgesGeometry) sobre faces translúcidas na cor do tema (azul-marinho no
 *   escuro, branco no claro); a tela continua opaca. Passe só de profundidade antes, para não somar camadas.
 *   Com ?nb=real, o visual detalhado (referência: cubo do resend.com): base e tampa finas com borda boleada polida, alumínio
 *   jateado (textura de grão), teclas de verdade numa geometria só, alto-falantes, dobradiça, portas, pés,
 *   vidro com reflexo sobre a tela e luz de recorte por trás.
 * - Com "reduzir movimento", ou se o WebGL falhar, nada carrega e a foto de sempre continua no lugar.
 * Quando o primeiro quadro sai, marca data-notebook="on" na página (o CSS esconde a moldura da foto).
 */

const NAVY = "#0b2e43";
const ICE = "#c8dfea";
const ACCENT = "#ff4f31";

const clamp = (value, min = 0, max = 1) => Math.max(min, Math.min(max, value));
const lerp = (a, b, k) => a + (b - a) * k;
const smooth = (x) => x * x * (3 - 2 * x);
const backOut = (k) => 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2;

function cssFont(variable, fallback) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
  return value || fallback;
}

function roundedRect(THREE, w, h, r) {
  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
}

/**
 * Placa de cantos arredondados com borda boleada. Tamanho final = w × h × depth (a borda entra na conta).
 * Grupos de material: 0 = faces de cima/baixo, 1 = laterais e borda (onde vai o metal polido).
 */
function slab(THREE, w, h, depth, r, bevel = 0.018, segments = 10, bevelSegments = 3) {
  const geometry = new THREE.ExtrudeGeometry(roundedRect(THREE, w - bevel * 2, h - bevel * 2, Math.max(0.001, r - bevel)), {
    depth: Math.max(0.001, depth - bevel * 2), bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments, curveSegments: segments,
  });
  geometry.center();
  return geometry;
}

/** Retângulo plano arredondado com UV de 0 a 1 (a ShapeGeometry sai com UV em unidades do desenho). */
function roundedPlane(THREE, w, h, r) {
  const geometry = new THREE.ShapeGeometry(roundedRect(THREE, w, h, r), 8);
  const pos = geometry.attributes.position;
  const uv = geometry.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / w + 0.5, pos.getY(i) / h + 0.5);
  return geometry;
}

/** Granulado fino (alumínio jateado): vira mapa de rugosidade e de relevo. */
function grainTexture(THREE) {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const x = c.getContext("2d");
  const img = x.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const v = 215 + Math.random() * 40;
    img.data.set([v, v, v, 255], i * 4);
  }
  x.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(0.6, 0.6);
  return tex;
}

/** Grade de furinhos do alto-falante. */
function grilleTexture(THREE) {
  const c = document.createElement("canvas");
  c.width = 64; c.height = 512;
  const x = c.getContext("2d");
  x.fillStyle = "rgba(4,8,12,0.75)";
  for (let row = 0; row < 46; row++) {
    for (let col = 0; col < 5; col++) {
      const cx = 8 + col * 12 + (row % 2) * 6;
      if (cx > 58) continue;
      x.beginPath(); x.arc(cx, 8 + row * 11, 2.6, 0, Math.PI * 2); x.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Teclado de verdade: cada tecla é uma pecinha boleada; tudo vira uma geometria só (um desenho por quadro).
 * Layout de 15 colunas: fileira de funções baixinha, números, letras, shift, espaço e setas.
 */
function keyboardGeometry(THREE, mergeGeometries, width) {
  const u = width / 15;
  const gap = 0.024;
  const keyT = 0.022;
  const rows = [
    { h: 0.55, keys: Array(15).fill(1) },
    { h: 1, keys: [...Array(13).fill(1), 2] },
    { h: 1, keys: [1.5, ...Array(12).fill(1), 1.5] },
    { h: 1, keys: [1.75, ...Array(11).fill(1), 2.25] },
    { h: 1, keys: [2.25, ...Array(10).fill(1), 2.75] },
    { h: 1, keys: [1, 1, 1, 1.25, 5.5, 1.25, 1, "arrows"] },
  ];
  const cache = new Map();
  const piece = (w, h) => {
    const id = `${w.toFixed(3)}x${h.toFixed(3)}`;
    if (!cache.has(id)) {
      const g = slab(THREE, w, h, keyT, Math.min(0.03, w / 4, h / 4), 0.007, 4, 2);
      g.rotateX(-Math.PI / 2);
      cache.set(id, g);
    }
    return cache.get(id);
  };
  const parts = [];
  const add = (cx, cz, w, h) => { const g = piece(w, h).clone(); g.translate(cx, 0, cz); parts.push(g); };
  let z = 0;
  rows.forEach((row) => {
    let x = -width / 2;
    const zc = z + (row.h * u) / 2;
    row.keys.forEach((k) => {
      if (k === "arrows") {
        // ← (↑ sobre ↓) → : as do meio dividem a altura
        const half = (u - gap) / 2 - gap / 4;
        add(x + u / 2, zc + u * 0.22, u - gap, half);
        add(x + u * 1.5, zc - u * 0.22, u - gap, half);
        add(x + u * 1.5, zc + u * 0.22, u - gap, half);
        add(x + u * 2.5, zc + u * 0.22, u - gap, half);
        x += u * 3;
        return;
      }
      add(x + (k * u) / 2, zc, k * u - gap, row.h * u - gap);
      x += k * u;
    });
    z += row.h * u;
  });
  const merged = mergeGeometries(parts);
  parts.forEach((g) => g.dispose());
  cache.forEach((g) => g.dispose());
  merged.translate(0, keyT / 2, -z / 2);
  return { geometry: merged, depth: z };
}

/** A tela: um site em miniatura com a foto de perfil. */
function drawScreen(ctx, photo) {
  const W = 1280;
  const H = 800;
  const sans = cssFont("--font-geist-sans", "system-ui, sans-serif");
  const brand = cssFont("--font-brand", "monospace");
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#0e3854");
  bg.addColorStop(1, NAVY);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);
  // barra do navegador
  ctx.fillStyle = "rgba(200,223,234,0.08)";
  ctx.fillRect(0, 0, W, 64);
  [ACCENT, "#e8b04a", "#5fc27e"].forEach((color, i) => { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(36 + i * 30, 32, 9, 0, Math.PI * 2); ctx.fill(); });
  ctx.fillStyle = "rgba(200,223,234,0.12)";
  ctx.beginPath(); ctx.roundRect(150, 16, 520, 32, 16); ctx.fill();
  ctx.fillStyle = "rgba(200,223,234,0.7)";
  ctx.font = `500 20px ${sans}`;
  ctx.textBaseline = "middle";
  ctx.fillText("bycauazin.com.br", 172, 33);
  // foto
  const px = 64, py = 110, pw = 470, ph = 626;
  ctx.save();
  ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 28); ctx.clip();
  ctx.fillStyle = "#123f5b";
  ctx.fillRect(px, py, pw, ph);
  if (photo?.complete && photo.naturalWidth) {
    const scale = Math.max(pw / photo.naturalWidth, ph / photo.naturalHeight);
    const dw = photo.naturalWidth * scale;
    const dh = photo.naturalHeight * scale;
    ctx.drawImage(photo, px + (pw - dw) / 2, py + (ph - dh) / 2, dw, dh);
  }
  ctx.restore();
  // texto
  const tx = 600;
  ctx.textBaseline = "alphabetic";
  ctx.font = `400 46px ${brand}`;
  const lt = ctx.measureText("<").width;
  const by = ctx.measureText("by").width;
  ctx.fillStyle = "rgba(200,223,234,0.55)"; ctx.fillText("<", tx, 190);
  ctx.fillStyle = ACCENT; ctx.fillText("by", tx + lt, 190);
  ctx.fillStyle = ICE; ctx.fillText("cauãzin", tx + lt + by, 190);
  ctx.fillStyle = "rgba(200,223,234,0.55)"; ctx.fillText("/>", tx + lt + by + ctx.measureText("cauãzin").width, 190);
  ctx.fillStyle = "#e4f0f6";
  ctx.font = `700 118px ${sans}`;
  ctx.fillText("Cauã", tx - 6, 330);
  ctx.fillStyle = "rgba(200,223,234,0.75)";
  ctx.font = `500 40px ${sans}`;
  const en = document.documentElement.dataset.lang === "en"; // a tela imita o topo da home, no idioma do site
  ctx.fillText(en ? "developer and teacher" : "desenvolvedor e professor", tx, 400);
  // botão igual ao do topo: largura pelo texto
  const cta = en ? "Message me on WhatsApp" : "Chamar no WhatsApp";
  ctx.font = `700 30px ${sans}`;
  const ctaW = Math.min(W - tx - 40, ctx.measureText(cta).width + 64);
  ctx.fillStyle = ACCENT;
  ctx.beginPath(); ctx.roundRect(tx, 450, ctaW, 72, 36); ctx.fill();
  ctx.fillStyle = NAVY;
  ctx.fillText(cta, tx + 32, 497);
  ctx.fillStyle = "rgba(200,223,234,0.16)";
  [[0, 420], [0, 300], [40, 360], [40, 240], [0, 330]].forEach(([indent, width], i) => { ctx.beginPath(); ctx.roundRect(tx + indent, 580 + i * 34, width, 14, 7); ctx.fill(); });
  ctx.fillStyle = ACCENT;
  ctx.beginPath(); ctx.roundRect(tx + 40, 614, 90, 14, 7); ctx.fill();
}

// ícones da dica de girar: setas para os lados (arrastar) em volta do mouse ou do dedo
const ICON_MOUSE = `<svg viewBox="0 0 36 24" width="27" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12H2.5M5 9.5 2.5 12 5 14.5M27 12h6.5M31 9.5l2.5 2.5-2.5 2.5"/><rect x="13" y="4" width="10" height="16" rx="5"/><path d="M18 7.5v3"/></svg>`;
const ICON_FINGER = `<svg viewBox="0 0 36 24" width="27" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12H2.5M5 9.5 2.5 12 5 14.5M27 12h6.5M31 9.5l2.5 2.5-2.5 2.5"/><path transform="translate(6 1)" d="M9 13V5.5a1.5 1.5 0 0 1 3 0V11l4.2.9a2 2 0 0 1 1.6 2.2l-.6 4.4a2 2 0 0 1-2 1.7H11a2 2 0 0 1-1.6-.8L6.3 15.3a1.4 1.4 0 0 1 2-2L9 14"/></svg>`;

// O modo (mouse = canvas fixo na tela; toque = quadro preso à página) é escolhido uma vez, ao montar. Se o tipo de
// ponteiro mudar com a página aberta (notebook com tela de toque, tablet com teclado, ou o modo celular do
// Inspecionar), o notebook é recriado do zero com um canvas novo (key), senão ficava preso no modo antigo e as
// alturas usadas pelas animações da página saíam erradas.
export default function HeroNotebook(props) {
  const [mode, setMode] = useState(0);
  useEffect(() => {
    const query = matchMedia("(hover: hover) and (pointer: fine)");
    const change = () => setMode((value) => value + 1);
    query.addEventListener("change", change);
    return () => query.removeEventListener("change", change);
  }, []);
  return <NotebookCanvas key={mode} {...props} />;
}

function NotebookCanvas({ anchorSelector, dockSelector }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const page = canvas.closest("[data-home-motion]");
    let disposed = false;
    const cleanups = [];
    // tira a marca do <html> que esconde a foto de reserva (intro-script.js): ao desenhar ou se o 3D falhar
    const stopWaiting3d = () => document.documentElement.removeAttribute("data-nb-wait");
    cleanups.push(stopWaiting3d);

    (async () => {
      let THREE;
      let RoomEnvironment;
      let mergeGeometries;
      try {
        THREE = await import("three");
        ({ RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js"));
        ({ mergeGeometries } = await import("three/examples/jsm/utils/BufferGeometryUtils.js"));
      } catch {
        stopWaiting3d();
        return;
      }
      if (disposed) return;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: (window.devicePixelRatio || 1) < 2, alpha: true, powerPreference: "low-power" });
      } catch {
        stopWaiting3d();
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, fine ? 1.75 : 2)); // no celular o quadro é pequeno (BOX)
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.NeutralToneMapping; // mantém o vermelhão e o azul fiéis à marca
      cleanups.push(() => renderer.dispose());

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      // luz principal pela frente + luz de recorte por trás (acende as bordas polidas, como no cubo do resend.com)
      const key = new THREE.DirectionalLight(0xffffff, 1.0);
      key.position.set(3, 5, 6);
      const rim = new THREE.DirectionalLight(0xd6e8f5, 2.2);
      rim.position.set(-5, 5, -7);
      const fill = new THREE.DirectionalLight(0xffe2d6, 0.35); // um toque quente por baixo, puxando o vermelhão
      fill.position.set(4, -3, 3);
      const ambient = new THREE.AmbientLight(0xffffff, 0.16);
      scene.add(key, rim, fill, ambient);
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 80);
      camera.position.set(0, 0, 12);

      // ── O notebook (unidades: base 3,2 de largura)
      // Dois visuais: "desenho" (padrão: traço fino + cores chapadas do site, se mistura com a página)
      // e "real" (metal polido, para comparar: ?nb=real).
      const drawn = new URLSearchParams(window.location.search).get("nb") !== "real";
      const BS = drawn ? 1 : 4; // borda em chanfro no desenho (vira traço duplo); boleada no real
      const BW = 3.2, BD = 2.2, BT = 0.1, LH = 2.1, LT = 0.06;
      const grain = grainTexture(THREE);
      cleanups.push(() => grain.dispose());
      // alumínio jateado (faces) + borda boleada polida (pega o brilho)
      const alu = new THREE.MeshStandardMaterial({ color: 0xbcc5cc, metalness: 0.85, roughness: 0.38, roughnessMap: grain, bumpMap: grain, bumpScale: 0.12 });
      const edge = new THREE.MeshStandardMaterial({ color: 0xe6ebef, metalness: 1, roughness: 0.16 });
      const shell = [alu, edge];
      const dark = new THREE.MeshStandardMaterial({ color: 0x080b0e, metalness: 0.2, roughness: 0.3 });
      const keyMat = new THREE.MeshStandardMaterial({ color: 0x141a20, metalness: 0.1, roughness: 0.58 });
      const wellMat = new THREE.MeshStandardMaterial({ color: 0x0c1014, roughness: 0.7 });
      const rubber = new THREE.MeshStandardMaterial({ color: 0x1a1f24, roughness: 0.9 });
      const hingeMat = new THREE.MeshStandardMaterial({ color: 0x2a3138, metalness: 0.8, roughness: 0.35 });
      const padMat = new THREE.MeshStandardMaterial({ color: 0xa7b1b8, metalness: 0.55, roughness: 0.22 });
      // tema claro: corpo grafite (o prateado sumia no fundo claro); tema escuro: prateado
      let themeKey = "";
      let langKey = document.documentElement.dataset.lang ?? "";
      const paintBody = () => {
        const light = document.documentElement.dataset.theme === "light";
        alu.color.setHex(light ? 0x3b4148 : 0xbcc5cc);
        alu.metalness = light ? 0.7 : 0.85;
        alu.roughness = light ? 0.46 : 0.38;
        edge.color.setHex(light ? 0x6f7882 : 0xe6ebef);
        padMat.color.setHex(light ? 0x48505a : 0xa7b1b8);
        themeKey = light ? "l" : "d";
        paintDrawn?.(light);
      };
      let paintDrawn = null; // definido mais abaixo no visual "desenho"
      paintBody();
      const themeWatch = new MutationObserver(paintBody);
      themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      cleanups.push(() => themeWatch.disconnect());

      const holder = new THREE.Group();
      const lean = new THREE.Group();
      const body = new THREE.Group();
      // spinner: giro livre ao arrastar (fica entre holder e lean, então gira nos eixos da tela)
      const spinner = new THREE.Group();
      holder.add(spinner);
      spinner.add(lean);
      lean.add(body);
      scene.add(holder);
      body.position.y = -0.55;

      // base: placa fina com borda boleada polida
      const top = BT / 2; // altura da face de cima da base
      const base = new THREE.Mesh(slab(THREE, BW, BD, BT, 0.16, 0.032, 12, BS), shell);
      base.rotation.x = -Math.PI / 2;
      body.add(base);
      const onDeck = (mesh, x, z, lift = 0.0015) => { mesh.rotation.x = -Math.PI / 2; mesh.position.set(x, top + lift, z); body.add(mesh); return mesh; };

      // teclado: rebaixo escuro + teclas de verdade
      const KW = 2.46;
      const keys = keyboardGeometry(THREE, mergeGeometries, KW);
      const keysZ = -BD / 2 + 0.27 + keys.depth / 2;
      onDeck(new THREE.Mesh(roundedPlane(THREE, KW + 0.05, keys.depth + 0.05, 0.05), wellMat), 0, keysZ);
      const keyboard = new THREE.Mesh(keys.geometry, keyMat);
      keyboard.position.set(0, top - 0.004, keysZ);
      body.add(keyboard);
      // alto-falantes dos dois lados do teclado
      const grille = grilleTexture(THREE);
      const grilleMat = new THREE.MeshStandardMaterial({ map: grille, transparent: true, roughness: 0.6, depthWrite: false });
      [-1, 1].forEach((side) => onDeck(new THREE.Mesh(new THREE.PlaneGeometry(0.15, keys.depth), grilleMat), side * (KW / 2 + 0.17), keysZ));
      // touchpad de vidro, com aro fino
      const padZ = keysZ + keys.depth / 2 + 0.47;
      const pad = new THREE.Mesh(slab(THREE, 1.25, 0.74, 0.006, 0.06, 0.003, 10, 1), [padMat, edge]);
      onDeck(pad, 0, padZ, 0.002);
      // cava para abrir a tampa, portas laterais e pés de borracha
      const notch = new THREE.Mesh(roundedPlane(THREE, 0.5, 0.03, 0.015), dark);
      notch.position.set(0, 0, BD / 2 + 0.0015);
      body.add(notch);
      [[-1, -0.55], [-1, -0.36], [1, -0.45]].forEach(([side, z], index) => {
        const port = new THREE.Mesh(index === 2 ? new THREE.CircleGeometry(0.016, 16) : roundedPlane(THREE, 0.12, 0.028, 0.014), dark);
        port.rotation.y = (side * Math.PI) / 2;
        port.position.set(side * (BW / 2 + 0.0015), 0, z);
        body.add(port);
      });
      const foot = new THREE.CylinderGeometry(0.07, 0.07, 0.025, 20);
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => {
        const m = new THREE.Mesh(foot, rubber);
        m.position.set(sx * (BW / 2 - 0.22), -BT / 2 - 0.01, sz * (BD / 2 - 0.2));
        body.add(m);
      });

      // dobradiça: cilindro escuro na traseira, a tampa gira em volta dele
      const HR = 0.06;
      const hinge = new THREE.Group();
      hinge.position.set(0, top + HR * 0.9, -BD / 2 + 0.07);
      body.add(hinge);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(HR, HR, BW - 0.8, 24), hingeMat);
      barrel.rotation.z = Math.PI / 2;
      hinge.add(barrel);
      const lid = new THREE.Group();
      hinge.add(lid);
      const lidShell = new THREE.Mesh(slab(THREE, BW, LH, LT, 0.16, 0.024, 12, BS), shell);
      lidShell.position.y = LH / 2;
      lid.add(lidShell);
      // frente da tampa: vidro preto de ponta a ponta, tela com cantos arredondados e câmera
      const front = LT / 2;
      const bezel = new THREE.Mesh(roundedPlane(THREE, BW - 0.05, LH - 0.05, 0.13), dark);
      bezel.position.set(0, LH / 2, front + 0.001);
      lid.add(bezel);
      const camDot = new THREE.Mesh(new THREE.CircleGeometry(0.018, 20), new THREE.MeshStandardMaterial({ color: 0x1b2833, metalness: 0.6, roughness: 0.15 }));
      camDot.position.set(0, LH - 0.06, front + 0.002);
      lid.add(camDot);

      const screenCanvas = document.createElement("canvas");
      screenCanvas.width = 1280; screenCanvas.height = 800;
      const screenCtx = screenCanvas.getContext("2d");
      const screenTex = new THREE.CanvasTexture(screenCanvas);
      screenTex.colorSpace = THREE.SRGBColorSpace;
      screenTex.anisotropy = 4;
      const SW = BW - 0.2;
      const screen = new THREE.Mesh(roundedPlane(THREE, SW, SW * 0.625, 0.05), new THREE.MeshBasicMaterial({ map: screenTex, toneMapped: false }));
      screen.position.set(0, LH / 2 + 0.01, front + 0.002);
      lid.add(screen);
      // reflexo do vidro: só soma brilho do ambiente por cima da tela (cor preta + mistura aditiva)
      const glass = new THREE.Mesh(
        roundedPlane(THREE, BW - 0.05, LH - 0.05, 0.13),
        new THREE.MeshPhysicalMaterial({ color: 0x000000, roughness: 0.08, metalness: 0, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, envMapIntensity: 0.55 }),
      );
      glass.position.set(0, LH / 2, front + 0.003);
      lid.add(glass);

      // ── Visual "desenho": traço fino sobre faces translúcidas na cor do tema (azul-marinho no escuro, branco no claro),
      // como um desenho de linha que deixa a página aparecer por trás. A tela (foto + textos) continua opaca.
      // Ordem de desenho: 1) profundidade de tudo (sem cor), 2) faces translúcidas só na camada da frente
      // (então não somam camadas nem mostram o miolo), 3) traço com teste de profundidade (some o que está atrás).
      const ink = drawn ? new THREE.LineBasicMaterial({ transparent: true, opacity: 0.9 }) : null;
      const keyInk = drawn ? new THREE.LineBasicMaterial({ transparent: true, opacity: 0.5 }) : null; // teclas: traço mais leve
      const accentInk = drawn ? new THREE.LineBasicMaterial({ color: 0xff4f31, transparent: true, opacity: 0.85 }) : null; // dobradiça e pés: traço vermelhão
      const tone = (() => {
        if (!drawn) return null;
        const make = (opacity) => new THREE.MeshBasicMaterial({
          transparent: true, opacity, depthWrite: false, depthFunc: THREE.LessEqualDepth,
          polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, toneMapped: false,
        });
        // dobradiça e pés: vermelhão com 3 tons de sombra, translúcido como o resto (leve, sem virar uma barra sólida)
        const steps = new Uint8Array([120, 190, 255]);
        const gradient = new THREE.DataTexture(steps, steps.length, 1, THREE.RedFormat);
        gradient.minFilter = gradient.magFilter = THREE.NearestFilter;
        gradient.needsUpdate = true;
        const accent = new THREE.MeshToonMaterial({
          color: 0xff4f31, gradientMap: gradient, transparent: true, opacity: 0.4, depthWrite: false, depthFunc: THREE.LessEqualDepth,
          polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1,
        });
        return { shell: make(0.42), dark: make(0.5), pad: make(0.3), accent, bezel: make(0.5), keys: make(0.35) };
      })();
      if (drawn) {
        glass.visible = false;
        const depthOnly = new THREE.MeshBasicMaterial({ colorWrite: false, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
        const role = new Map([[alu, "shell"], [edge, "shell"], [hingeMat, "accent"], [rubber, "accent"], [dark, "dark"], [keyMat, "dark"], [wellMat, "dark"], [padMat, "pad"]]);
        const meshes = [];
        body.traverse((node) => { if (node.isMesh && node !== glass) meshes.push(node); });
        meshes.forEach((node) => {
          const mats = Array.isArray(node.material) ? node.material : [node.material];
          const r = node === bezel ? "bezel" : node === keyboard ? "keys" : role.get(mats[0]) ?? (node === camDot ? "dark" : null);
          if (r) {
            node.material = tone[r];
            node.renderOrder = 1;
            const prepass = new THREE.Mesh(node.geometry, depthOnly);
            prepass.renderOrder = 0;
            node.add(prepass);
          } else if (node === screen) {
            node.renderOrder = 1; // tela opaca, na mesma etapa das faces
          }
          if (node.material === grilleMat) { node.renderOrder = 2; return; } // furinhos do alto-falante já são desenho
          // contorno: arestas com mais de 35° de dobra + bordas soltas (a EdgesGeometry inclui as duas)
          const lines = new THREE.LineSegments(new THREE.EdgesGeometry(node.geometry, 35), node === keyboard ? keyInk : r === "accent" ? accentInk : ink);
          lines.renderOrder = 3;
          node.add(lines);
        });
        // luz do desenho (só a dobradiça, os pés e os furinhos do alto-falante usam luz)
        key.intensity = 1.3;
        rim.intensity = 0.5;
        fill.intensity = 0.2;
        ambient.intensity = 0.9;
        // cores do tema: escuro = faces azul-marinho e traço gelo; claro = faces brancas e traço azul-marinho
        paintDrawn = (light) => {
          const face = light ? 0xffffff : 0x0b2e43;
          tone.shell.color.setHex(face);
          tone.pad.color.setHex(light ? 0xf4f9fc : 0x123d57);
          tone.dark.color.setHex(light ? 0xe3edf3 : 0x08222f);
          tone.bezel.color.setHex(light ? 0xffffff : 0x08222f);
          tone.keys.color.setHex(face);
          ink.color.setHex(light ? 0x0b2e43 : 0xc8dfea);
          keyInk.color.setHex(light ? 0x0b2e43 : 0xc8dfea);
          tone.shell.opacity = light ? 0.55 : 0.42;
        };
        paintDrawn(document.documentElement.dataset.theme === "light");
      }
      const photo = new Image();
      const paintScreen = () => { if (disposed) return; drawScreen(screenCtx, photo); screenTex.needsUpdate = true; };
      photo.onload = paintScreen;
      photo.src = "/foto-perfil-web.jpg";
      paintScreen();
      document.fonts?.ready.then(paintScreen);
      // troca de idioma: redesenha a tela (langKey entra na chave de redesenho do celular)
      const langWatch = new MutationObserver(() => { langKey = document.documentElement.dataset.lang ?? ""; paintScreen(); });
      langWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-lang"] });
      cleanups.push(() => langWatch.disconnect());

      // logo na tampa, por fora: sem luz (MeshBasic), mantém as cores da marca em qualquer ângulo do giro
      const logoImg = new Image();
      logoImg.onload = () => {
        if (disposed) return;
        const c = document.createElement("canvas");
        c.width = c.height = 512;
        const x = c.getContext("2d");
        const s = Math.min(460 / logoImg.naturalWidth, 460 / logoImg.naturalHeight) || 1;
        const w = (logoImg.naturalWidth || 460) * s;
        const h = (logoImg.naturalHeight || 460) * s;
        x.drawImage(logoImg, (512 - w) / 2, (512 - h) / 2, w, h);
        const tex = new THREE.CanvasTexture(c);
        tex.colorSpace = THREE.SRGBColorSpace;
        const sticker = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: !drawn, polygonOffset: true, polygonOffsetFactor: -2 }));
        sticker.renderOrder = 2; // no desenho, por cima da face translúcida da tampa
        sticker.position.set(0, LH / 2, -LT / 2 - 0.002);
        sticker.rotation.y = Math.PI;
        lid.add(sticker);
      };
      logoImg.src = "/logo-sticker.svg";

      // sombra macia embaixo (textura, sem sombra em tempo real)
      const shadowCanvas = document.createElement("canvas");
      shadowCanvas.width = shadowCanvas.height = 128;
      {
        const x = shadowCanvas.getContext("2d");
        const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
        g.addColorStop(0, "rgba(0,0,0,0.5)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        x.fillStyle = g;
        x.fillRect(0, 0, 128, 128);
      }
      const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shadowCanvas), transparent: true, depthWrite: false }));
      scene.add(shadow);

      // ── Tamanho
      // Computador: canvas fixo do tamanho da tela; o notebook anda dentro dele.
      // Celular (toque): canvas pequeno (BOX) preso à página (position: absolute), movido com transform.
      // Parado, ele rola junto com o texto pelo próprio navegador, sem atraso (no iPhone a rolagem roda
      // fora da página e um canvas fixo reposicionado a cada quadro "nadava" atrás do conteúdo).
      const BOX = 360;
      const FILL = 0.66; // parte do quadro ocupada pelo notebook parado (folga para girar sem cortar a tampa)
      const local = !fine;
      if (local) {
        canvas.classList.add(styles.local);
        canvas.style.width = `${BOX}px`;
        canvas.style.height = `${BOX}px`;
      }
      let W = 1;
      let H = 1;
      let lastWidth = 0;
      const fit = () => {
        if (local) {
          // a barra do Safari muda só a altura: ignora, para as paradas não "pularem" durante a rolagem
          if (window.innerWidth === lastWidth) return;
          lastWidth = window.innerWidth;
          W = window.innerWidth;
          H = window.innerHeight;
          renderer.setSize(BOX, BOX, false);
          camera.aspect = 1;
        } else {
          W = canvas.clientWidth || window.innerWidth;
          H = canvas.clientHeight || window.innerHeight;
          renderer.setSize(W, H, false);
          camera.aspect = W / H;
        }
        camera.updateProjectionMatrix();
      };
      fit();
      window.addEventListener("resize", fit);
      cleanups.push(() => window.removeEventListener("resize", fit));

      // ── Entrada
      const mouse = { x: 0, y: 0, lx: 0, ly: 0 };
      const onMove = (event) => {
        if (event.pointerType !== "mouse") return;
        mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.y = (event.clientY / window.innerHeight) * 2 - 1;
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      cleanups.push(() => window.removeEventListener("pointermove", onMove));

      // ── Girar arrastando (mouse clicado ou dedo): gira para qualquer lado, com embalo ao soltar,
      // em 360° nos dois eixos, e depois volta devagar para a pose de descanso pelo caminho mais curto.
      // Computador: o canvas não recebe clique (cobre a tela toda), então o clique é testado na área do notebook (hit).
      // Celular: uma área de toque própria (hitEl), menor que o quadro e só no meio do notebook, para não cobrir
      // links vizinhos; touch-action: none (gira em 360°; rolar começando em cima dele não rola a página).
      const spin = { q: spinner.quaternion, vx: 0, vy: 0, drag: false, lastX: 0, lastY: 0, id: null };
      // dica de girar: caixa do notebook projetada na tela, para a dica ficar logo abaixo da borda real
      const hintBox = new THREE.Box3();
      const hintCorner = new THREE.Vector3();
      const bottomOnScreen = () => {
        holder.updateMatrixWorld(true);
        hintBox.setFromObject(lean);
        const r = canvas.getBoundingClientRect();
        let maxY = -Infinity;
        for (let i = 0; i < 8; i++) {
          hintCorner.set(i & 1 ? hintBox.max.x : hintBox.min.x, i & 2 ? hintBox.max.y : hintBox.min.y, i & 4 ? hintBox.max.z : hintBox.min.z).project(camera);
          maxY = Math.max(maxY, r.top + (1 - hintCorner.y) / 2 * r.height);
        }
        return maxY;
      };
      const axisX = new THREE.Vector3(1, 0, 0);
      const axisY = new THREE.Vector3(0, 1, 0);
      const qTmp = new THREE.Quaternion();
      const qRest = new THREE.Quaternion();
      // gira em 360° nos dois eixos da tela: para os lados (eixo vertical) e para cima/baixo (eixo horizontal)
      const turn = (ax, ay) => {
        spin.q.premultiply(qTmp.setFromAxisAngle(axisY, ax));
        spin.q.premultiply(qTmp.setFromAxisAngle(axisX, ay));
      };
      const hit = { x: 0, y: 0, r: 0, on: false };
      const inside = (event) => hit.on && Math.hypot(event.clientX - hit.x, (event.clientY - hit.y) * 1.3) < hit.r;
      let hitEl = null;
      if (local && canvas.parentNode) {
        hitEl = document.createElement("div");
        hitEl.className = styles.spinHit;
        hitEl.setAttribute("aria-hidden", "true");
        hitEl.style.width = `${BOX * 0.52}px`;
        hitEl.style.height = `${BOX * 0.42}px`;
        canvas.parentNode.appendChild(hitEl);
        cleanups.push(() => hitEl.remove());
      }
      // Dica discreta embaixo do notebook ("arraste para girar"): ícone de mouse no computador, de dedo no celular.
      // Só aparece com ele parado e aberto no topo, e some de vez depois do primeiro giro.
      const hintEl = document.createElement("div");
      hintEl.className = `${styles.spinHint} ${local ? styles.local : ""}`;
      hintEl.setAttribute("aria-hidden", "true");
      hintEl.innerHTML = `${local ? ICON_FINGER : ICON_MOUSE}<span data-pt="">arraste para girar</span><span data-en="">drag to spin</span>`;
      (local ? canvas.parentNode : document.body)?.appendChild(hintEl);
      cleanups.push(() => hintEl.remove());
      let spun = false;
      let lastHint = "";
      const grab = (event) => {
        spun = true;
        spin.drag = true; spin.lastX = event.clientX; spin.lastY = event.clientY; spin.id = event.pointerId; spin.vx = spin.vy = 0;
        document.documentElement.style.cursor = "grabbing";
      };
      const onDown = (event) => {
        if (local ? event.target !== hitEl : (event.pointerType !== "mouse" || event.button !== 0 || !inside(event))) return;
        if (!local) event.preventDefault(); // sem selecionar texto ao arrastar
        if (local) hitEl.setPointerCapture?.(event.pointerId);
        grab(event);
      };
      const onDrag = (event) => {
        if (!spin.drag) {
          if (!local && event.pointerType === "mouse") document.documentElement.style.cursor = inside(event) ? "grab" : "";
          return;
        }
        if (event.pointerId !== spin.id) return;
        const dx = event.clientX - spin.lastX;
        const dy = event.clientY - spin.lastY;
        spin.lastX = event.clientX;
        spin.lastY = event.clientY;
        const k = local ? 0.018 : 0.012;
        turn(dx * k, dy * k);
        spin.vx = dx * k;
        spin.vy = dy * k;
      };
      const onUp = (event) => {
        if (!spin.drag || event.pointerId !== spin.id) return;
        spin.drag = false;
        document.documentElement.style.cursor = "";
      };
      const target = local ? hitEl : window;
      target.addEventListener("pointerdown", onDown);
      window.addEventListener("pointermove", onDrag, { passive: true });
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
      cleanups.push(() => {
        target.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointermove", onDrag);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);
        document.documentElement.style.cursor = "";
      });
      const stepSpin = () => {
        if (spin.drag) return;
        if (Math.hypot(spin.vx, spin.vy) > 0.0008) { turn(spin.vx, spin.vy); spin.vx *= 0.94; spin.vy *= 0.94; return; }
        spin.vx = spin.vy = 0;
        if (spin.q.angleTo(qRest) < 0.0005) spin.q.identity();
        else spin.q.slerp(qRest, 0.06); // volta pelo caminho mais curto
      };

      // a entrada conta do primeiro quadro desenhado depois da cortina (o three.js pode chegar depois dela)
      let revealed = false;
      let enterAt = -1;
      const stopWaiting = onIntroReveal(() => { revealed = true; });
      cleanups.push(stopWaiting);

      // ── Laço: só com a aba visível e o notebook na tela
      const halfH = Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
      let raf = 0;
      let marked = false;
      let lastKey = "";
      let lastTransform = "";
      const flight = { pos: -1, from: 0, target: 0, start: 0, dur: 0 };
      const tick = (nowMs) => {
        raf = requestAnimationFrame(tick);
        if (document.hidden) return;
        const t = nowMs / 1000;
        if (revealed && enterAt < 0) enterAt = t;
        // Paradas: o lugar da foto no topo e cada [data-notebook-dock] da página, na ordem do HTML (Projetos, Tecnologias).
        // Em cada parada fica preso ao lugar dele (rola junto com o texto, sem passar por cima de nada)
        // e espera um pouco antes de seguir para a próxima.
        // Depois da última (Projetos em destaque, que fica fixo enquanto a pilha sobe), sai junto com o título.
        // lugar no topo: o primeiro que estiver visível (no celular, o espaço entre o texto e os botões; no computador, o da foto)
        const anchor = [...document.querySelectorAll(anchorSelector)].find((element) => element.offsetWidth > 0);
        // só as paradas visíveis (no celular a de Projetos fica escondida: ele para em Tecnologias)
        const docks = [...document.querySelectorAll(dockSelector)].filter((element) => element.offsetWidth > 0);
        if (!anchor || !docks.length) return;
        const scroll = window.scrollY;
        const stops = [anchor, ...docks].map((element, index) => {
          const r = element.getBoundingClientRect();
          return { x: r.left + r.width / 2, y: r.top + r.height / 2, doc: r.top + r.height / 2 + scroll, size: index === 0 ? Math.min(r.width, r.height) * (fine ? 1.05 : 1.12) : r.width };
        });
        // O voo não é preso à rolagem: a rolagem só diz para onde ele deve ir (target) e ele vai sozinho,
        // no tempo dele, até completar o trajeto. Voltar a rolagem para cima faz o caminho de volta.
        // Cada gatilho tem uma folga (10% da tela) para não ficar indo e voltando perto do ponto.
        // Computador: posição 0 = topo, depois cada [data-notebook-dock] na ordem do HTML (hoje Projetos e Tecnologias).
        //   Vai para cada parada quando ela passa de 85% da tela (antes as duas usavam a primeira parada; com
        //   Projetos primeiro, cujo título fica preso, a segunda nunca disparava).
        // Celular: 0 = topo, 0,5 = fora da tela pela direita, 1 = Tecnologias.
        //   Sai quando o espaço do topo sobe até 35% da tela; entra quando Tecnologias chega a 80%.
        const steps = local
          ? [[stops[0].y, 0.35], [stops[stops.length - 1].y, 0.8]]
          : stops.slice(1).map((stop) => [stop.y, 0.85]); // cada parada pelo seu próprio lugar: vai quando ela passa de 85% da tela
        const unitStep = local ? 0.5 : 1;
        // em sequência: um gatilho só vale se os anteriores também valem (voltou o topo, volta para o topo)
        let target = 0;
        for (let index = 0; index < steps.length; index++) {
          const [y, at] = steps[index];
          const reached = flight.target >= (index + 1) * unitStep - 1e-6;
          if (!(y < H * (at + (reached ? 0.1 : 0)))) break;
          target = (index + 1) * unitStep;
        }
        if (flight.pos < 0) { flight.pos = flight.from = flight.target = target; } // abriu a página já no meio: sem voo
        if (target !== flight.target) {
          flight.from = flight.pos;
          flight.target = target;
          flight.start = t;
          // computador: 1,4 s por trecho; celular: 0,6 s para sair e 0,6 s para entrar
          flight.dur = Math.min(2.2, Math.max(0.45, Math.abs(target - flight.from) * (local ? 1.2 : 1.4)));
        }
        const f = flight.dur ? clamp((t - flight.start) / flight.dur) : 1;
        flight.pos = lerp(flight.from, flight.target, f < 0.5 ? 4 * f ** 3 : 1 - (-2 * f + 2) ** 3 / 2);

        // entrada (~2,6 s): cai em 1,7 s dando uma volta inteira que desacelera até 2,1 s; a tampa abre de 1,2 s a 2,6 s
        const k = enterAt < 0 ? 0 : clamp((t - enterAt) / 1.7);
        const spinIn = enterAt < 0 ? 0 : 1 - (1 - clamp((t - enterAt) / 2.1)) ** 3;
        const open = enterAt < 0 ? 0 : smooth(clamp((t - enterAt - 1.2) / 1.4));
        const drop = 1 - backOut(k);
        let es;
        let sizeNow;
        let sx;
        let sy;
        let from = stops[0];
        if (local) {
          // Celular: os botões ocupam a largura toda, então o voo não corta a tela na diagonal.
          // Sai do topo pela lateral direita (na altura em que está) e entra de novo pela direita
          // já na altura de Tecnologias, sem passar por cima de botões, textos ou da linha da seção.
          const start = stops[0];
          const dock = stops[stops.length - 1];
          const away = (size) => W + size * 0.75;
          es = clamp(flight.pos);
          if (es > 0.5) {
            sizeNow = dock.size;
            sx = lerp(away(sizeNow), dock.x, (es - 0.5) * 2);
            sy = dock.y;
          } else {
            sizeNow = start.size;
            sx = lerp(start.x, away(sizeNow), es * 2);
            sy = start.y;
          }
        } else {
          const i = Math.max(0, Math.min(Math.floor(flight.pos), stops.length - 2));
          from = stops[i];
          const to = stops[Math.min(i + 1, stops.length - 1)];
          es = clamp(flight.pos - i);
          // parada abaixo da tela (Projetos ainda não subiu): espera FORA da tela, logo abaixo da borda,
          // e entra subindo junto com ela (pedido do usuário: não pode ficar parado à vista esperando)
          const restY = (stop, index) => (index === 0 ? stop.y : Math.min(stop.y, H + stop.size * 0.8));
          const fromY = Math.max(restY(from, i), -H * 0.2);
          const toY = restY(to, i + 1);
          sizeNow = Math.exp(lerp(Math.log(Math.max(from.size, 30)), Math.log(Math.max(to.size, 30)), es));
          sx = lerp(from.x, to.x, es);
          sy = lerp(fromY, toY, es);
        }
        sy -= drop * H * 0.9;
        let unit;
        if (local) {
          // posição na página (não na tela) e tamanho por CSS; o notebook fica centrado no quadro
          const pageRect = page.getBoundingClientRect();
          const scale = sizeNow / (BOX * FILL);
          const x = Math.round((sx - pageRect.left - (BOX * scale) / 2) * 2) / 2;
          const y = Math.round((sy - pageRect.top - (BOX * scale) / 2) * 2) / 2;
          const transform = `translate3d(${x}px, ${y}px, 0) scale(${scale.toFixed(4)})`;
          if (transform !== lastTransform) {
            canvas.style.transform = transform;
            lastTransform = transform;
            // área de toque: centrada no notebook (o quadro tem o notebook no meio)
            if (hitEl) hitEl.style.transform = `translate3d(${x + BOX * scale * 0.24}px, ${y + BOX * scale * 0.29}px, 0) scale(${scale.toFixed(4)})`;
          }
          unit = FILL * 2 * halfH / 3.6;
          holder.position.set(0, 0, 0);
        } else {
          const half = sizeNow * 0.7;
          if (sy + half < 0 || sy - half > H || sx + half < 0 || sx - half > W) { canvas.style.visibility = "hidden"; return; }
          canvas.style.visibility = "visible";
          unit = (sizeNow / H) * 2 * halfH / 3.6;
          holder.position.set((sx / W * 2 - 1) * halfH * camera.aspect, -(sy / H * 2 - 1) * halfH, 0);
        }
        holder.scale.setScalar(unit);
        mouse.lx = lerp(mouse.lx, fine ? mouse.x : 0, 0.06); // celular: parado, sem balanço (não redesenha à toa)
        mouse.ly = lerp(mouse.ly, fine ? mouse.y : 0, 0.06);
        const free = 1 - Math.sin(Math.PI * es); // segue o mouse parado; no meio do voo, não
        // área de clique para girar (computador): só com ele parado numa parada e já aberto
        hit.on = !local && free > 0.9 && open > 0.95;
        hit.x = sx; hit.y = sy; hit.r = sizeNow * 0.62;
        stepSpin();
        // celular: menos inclinado (0,2) para ficar de frente, não visto de cima (pedido do usuário)
        lean.rotation.set((local ? 0.2 : 0.42) + mouse.ly * 0.22 * free, -0.5 + mouse.lx * 0.55 * free + es * Math.PI * 2 + (1 - spinIn) * (1.6 + Math.PI * 2), -mouse.lx * 0.06 * free);
        if (!local) holder.position.y += Math.sin(t * 1.1) * 0.05 * free * unit;
        hinge.rotation.x = lerp(Math.PI / 2 - 0.02, -0.3, open);

        shadow.position.set(holder.position.x, holder.position.y - 1.25 * unit, -2);
        shadow.scale.set((local ? 3.6 : 4.6) * unit, 1.3 * unit, 1);
        // sombra só no topo: nas paradas (Tecnologias, Projetos) ela cairia por cima dos cartões
        const atTop = local ? Math.max(0, 1 - es * 2) : from === stops[0] ? 1 - es : 0;
        shadow.material.opacity = free * atTop * clamp(1 - drop * 1.5) * (drawn ? 0.35 : 0.85);
        // dica de girar: logo abaixo do notebook (computador: na tela; celular: na página, como o quadro)
        const hintOn = !spun && open > 0.95 && atTop > 0.98 && free > 0.9;
        const hx = local ? sx - page.getBoundingClientRect().left : sx;
        // abaixo da caixa projetada do notebook (a caixa já inclui a inclinação), com 10 px de folga
        const bottom = hintOn ? bottomOnScreen() + 10 : sy + sizeNow * 0.42;
        const hy = local ? bottom - page.getBoundingClientRect().top : bottom;
        const hint = `${hintOn}|${Math.round(hx)}|${Math.round(hy)}`;
        if (hint !== lastHint) {
          lastHint = hint;
          hintEl.style.transform = `translate3d(${Math.round(hx)}px, ${Math.round(hy)}px, 0) translateX(-50%)`;
          if (hintOn) hintEl.dataset.on = ""; else delete hintEl.dataset.on;
        }
        // celular: só redesenha quando algo muda (entrada, tampa, voo); parado não gasta nada
        const key = local ? `${k.toFixed(3)}|${spinIn.toFixed(4)}|${open.toFixed(3)}|${es.toFixed(4)}|${atTop.toFixed(3)}|${themeKey}|${langKey}|${spin.q.x.toFixed(4)},${spin.q.y.toFixed(4)},${spin.q.z.toFixed(4)}` : "";
        if (!local || key !== lastKey) { renderer.render(scene, camera); lastKey = key; }
        if (!marked && enterAt >= 0) { marked = true; canvas.dataset.on = ""; if (hitEl) hitEl.dataset.on = ""; page?.setAttribute("data-notebook", "on"); stopWaiting3d(); }
      };
      raf = requestAnimationFrame(tick);
      cleanups.push(() => cancelAnimationFrame(raf));
      cleanups.push(() => page?.removeAttribute("data-notebook"));
    })();

    return () => {
      disposed = true;
      cleanups.forEach((fn) => fn());
    };
  }, [anchorSelector, dockSelector]);

  return <canvas className={styles.canvas} ref={canvasRef} aria-hidden="true" />;
}
