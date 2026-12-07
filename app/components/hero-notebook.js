"use client";

import { useEffect, useRef } from "react";
import { onIntroReveal } from "./intro-script";
import styles from "./hero-notebook.module.css";

/*
 * Notebook 3D do topo da home (three.js, carregado só no navegador com import()).
 * - Entra uma vez: cai do alto e abre a tampa, mostrando a foto na tela. Espera a cortina da abertura (site-intro.js).
 * - Computador: inclina para o lado do mouse. Celular: balança de leve sozinho.
 * - Rolagem: ao passar de certos pontos, sai do lugar da foto (`anchor`) e voa girando até as paradas (`dock`).
 *   O voo tem tempo próprio (não fica preso à rolagem): começa e termina sozinho; rolar para cima faz a volta.
 * - Leve: só desenha enquanto aparece e com a aba visível; resolução limitada (1,75 computador, 1,25 celular);
 *   30 quadros por segundo no celular; materiais simples (MeshStandardMaterial), sem sombra em tempo real.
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

function slab(THREE, w, h, depth, r) {
  const geometry = new THREE.ExtrudeGeometry(roundedRect(THREE, w, h, r), {
    depth, bevelEnabled: true, bevelThickness: 0.018, bevelSize: 0.018, bevelSegments: 3, curveSegments: 10,
  });
  geometry.center();
  return geometry;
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
  ctx.fillText(en ? "developer & teacher" : "desenvolvedor & professor", tx, 400);
  ctx.fillStyle = ACCENT;
  ctx.beginPath(); ctx.roundRect(tx, 450, 430, 72, 36); ctx.fill();
  ctx.fillStyle = NAVY;
  ctx.font = `700 30px ${sans}`;
  ctx.fillText(en ? "Talk about a project ↗" : "Falar sobre um projeto ↗", tx + 32, 497);
  ctx.fillStyle = "rgba(200,223,234,0.16)";
  [[0, 420], [0, 300], [40, 360], [40, 240], [0, 330]].forEach(([indent, width], i) => { ctx.beginPath(); ctx.roundRect(tx + indent, 580 + i * 34, width, 14, 7); ctx.fill(); });
  ctx.fillStyle = ACCENT;
  ctx.beginPath(); ctx.roundRect(tx + 40, 614, 90, 14, 7); ctx.fill();
}

function drawKeys(ctx) {
  ctx.fillStyle = "#1a2229";
  ctx.fillRect(0, 0, 1024, 380);
  ctx.fillStyle = "#0c1115";
  const rows = [14, 14, 13, 12];
  rows.forEach((count, row) => {
    const keyW = 1024 / 14.6;
    const offset = (14 - count) * keyW * 0.5 + 6;
    for (let i = 0; i < count; i++) { ctx.beginPath(); ctx.roundRect(offset + i * keyW, 14 + row * 74, keyW - 8, 62, 8); ctx.fill(); }
  });
  ctx.beginPath(); ctx.roundRect(250, 14 + 4 * 74, 520, 54, 8); ctx.fill();
}

export default function HeroNotebook({ anchorSelector, dockSelector }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const page = canvas.closest("[data-home-motion]");
    let disposed = false;
    const cleanups = [];

    (async () => {
      let THREE;
      let RoomEnvironment;
      try {
        THREE = await import("three");
        ({ RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js"));
      } catch {
        return;
      }
      if (disposed) return;

      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, antialias: (window.devicePixelRatio || 1) < 2, alpha: true, powerPreference: "low-power" });
      } catch {
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, fine ? 1.75 : 2)); // no celular o quadro é pequeno (BOX)
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.NeutralToneMapping; // mantém o vermelhão e o azul fiéis à marca
      cleanups.push(() => renderer.dispose());

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      const key = new THREE.DirectionalLight(0xffffff, 1.1);
      key.position.set(3, 5, 6);
      scene.add(key, new THREE.AmbientLight(0xffffff, 0.2));
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 80);
      camera.position.set(0, 0, 12);

      // ── O notebook (unidades: base 3,2 de largura)
      const BW = 3.2, BD = 2.2, BT = 0.12, LH = 2.1, LT = 0.07;
      const alu = new THREE.MeshStandardMaterial({ color: 0xbcc5cc, metalness: 0.85, roughness: 0.34 });
      const dark = new THREE.MeshStandardMaterial({ color: 0x0d1317, roughness: 0.55 });
      const padMat = new THREE.MeshStandardMaterial({ color: 0xa7b1b8, metalness: 0.6, roughness: 0.45 });
      // tema claro: corpo grafite (o prateado sumia no fundo claro); tema escuro: prateado
      let themeKey = "";
      let langKey = document.documentElement.dataset.lang ?? "";
      const paintBody = () => {
        const light = document.documentElement.dataset.theme === "light";
        alu.color.setHex(light ? 0x3b4148 : 0xbcc5cc);
        alu.metalness = light ? 0.7 : 0.85;
        alu.roughness = light ? 0.42 : 0.34;
        padMat.color.setHex(light ? 0x4a5159 : 0xa7b1b8);
        themeKey = light ? "l" : "d";
      };
      paintBody();
      const themeWatch = new MutationObserver(paintBody);
      themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      cleanups.push(() => themeWatch.disconnect());

      const holder = new THREE.Group();
      const lean = new THREE.Group();
      const body = new THREE.Group();
      holder.add(lean);
      lean.add(body);
      scene.add(holder);
      body.position.y = -0.55;

      const base = new THREE.Mesh(slab(THREE, BW, BD, BT, 0.12), alu);
      base.rotation.x = -Math.PI / 2;
      body.add(base);

      const keysCanvas = document.createElement("canvas");
      keysCanvas.width = 1024; keysCanvas.height = 380;
      drawKeys(keysCanvas.getContext("2d"));
      const keysTex = new THREE.CanvasTexture(keysCanvas);
      keysTex.colorSpace = THREE.SRGBColorSpace;
      const keyboard = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 1.04), new THREE.MeshStandardMaterial({ map: keysTex, roughness: 0.7 }));
      keyboard.rotation.x = -Math.PI / 2;
      keyboard.position.set(0, BT / 2 + 0.021, -0.3);
      body.add(keyboard);
      const pad = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 0.62), padMat);
      pad.rotation.x = -Math.PI / 2;
      pad.position.set(0, BT / 2 + 0.021, 0.68);
      body.add(pad);

      const hinge = new THREE.Group();
      hinge.position.set(0, BT / 2, -BD / 2 + 0.04);
      body.add(hinge);
      const lid = new THREE.Group();
      hinge.add(lid);
      const lidShell = new THREE.Mesh(slab(THREE, BW, LH, LT, 0.12), alu);
      lidShell.position.y = LH / 2;
      lid.add(lidShell);
      const bezel = new THREE.Mesh(new THREE.PlaneGeometry(BW - 0.08, LH - 0.08), dark);
      bezel.position.set(0, LH / 2, LT / 2 + 0.022);
      lid.add(bezel);

      const screenCanvas = document.createElement("canvas");
      screenCanvas.width = 1280; screenCanvas.height = 800;
      const screenCtx = screenCanvas.getContext("2d");
      const screenTex = new THREE.CanvasTexture(screenCanvas);
      screenTex.colorSpace = THREE.SRGBColorSpace;
      screenTex.anisotropy = 4;
      const screen = new THREE.Mesh(new THREE.PlaneGeometry(BW - 0.26, (BW - 0.26) * 0.625), new THREE.MeshBasicMaterial({ map: screenTex, toneMapped: false }));
      screen.position.set(0, LH / 2 + 0.02, LT / 2 + 0.024);
      lid.add(screen);
      const photo = new Image();
      const paintScreen = () => { if (disposed) return; drawScreen(screenCtx, photo); screenTex.needsUpdate = true; };
      photo.onload = paintScreen;
      photo.src = "/foto-perfil.jpg";
      paintScreen();
      document.fonts?.ready.then(paintScreen);
      // troca de idioma: redesenha a tela (langKey entra na chave de redesenho do celular)
      const langWatch = new MutationObserver(() => { langKey = document.documentElement.dataset.lang ?? ""; paintScreen(); });
      langWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-lang"] });
      cleanups.push(() => langWatch.disconnect());

      // logo na tampa, por fora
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
        const sticker = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshStandardMaterial({ map: tex, transparent: true, roughness: 0.5, polygonOffset: true, polygonOffsetFactor: -2 }));
        sticker.position.set(0, LH / 2, -LT / 2 - 0.024);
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
      const BOX = 300;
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
        // Paradas: o lugar da foto no topo e cada [data-notebook-dock] da página, na ordem (Tecnologias, Projetos).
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
        // Computador: posição 0 = topo, 1 = Tecnologias, 2 = Projetos.
        //   Vai para Tecnologias quando ela passa de 85% da tela; para Projetos quando Tecnologias sobe até 20%.
        // Celular: 0 = topo, 0,5 = fora da tela pela direita, 1 = Tecnologias.
        //   Sai quando o espaço do topo sobe até 35% da tela; entra quando Tecnologias chega a 80%.
        const steps = local
          ? [[stops[0].y, 0.35], [stops[stops.length - 1].y, 0.8]]
          : stops.slice(1).map((stop, index) => [stops[1].y, index === 0 ? 0.85 : 0.2]);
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

        const k = enterAt < 0 ? 0 : clamp((t - enterAt) / 1.3);
        const open = enterAt < 0 ? 0 : smooth(clamp((t - enterAt - 0.55) / 1.1));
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
          // parada abaixo da tela (Projetos ainda não subiu): espera na parte de baixo e sobe junto quando ela chegar
          const restY = (stop, index) => (index === 0 ? stop.y : Math.min(stop.y, H - stop.size * 0.55));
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
          const scale = sizeNow / (BOX * 0.8);
          const x = Math.round((sx - pageRect.left - (BOX * scale) / 2) * 2) / 2;
          const y = Math.round((sy - pageRect.top - (BOX * scale) / 2) * 2) / 2;
          const transform = `translate3d(${x}px, ${y}px, 0) scale(${scale.toFixed(4)})`;
          if (transform !== lastTransform) { canvas.style.transform = transform; lastTransform = transform; }
          unit = 0.8 * 2 * halfH / 3.6;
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
        lean.rotation.set(0.42 + mouse.ly * 0.22 * free, -0.5 + mouse.lx * 0.55 * free + es * Math.PI * 2 + (1 - smooth(k)) * 1.6, -mouse.lx * 0.06 * free);
        if (!local) holder.position.y += Math.sin(t * 1.1) * 0.05 * free * unit;
        hinge.rotation.x = lerp(Math.PI / 2 - 0.02, -0.3, open);

        shadow.position.set(holder.position.x, holder.position.y - 1.25 * unit, -2);
        shadow.scale.set((local ? 3.6 : 4.6) * unit, 1.3 * unit, 1);
        // sombra só no topo: nas paradas (Tecnologias, Projetos) ela cairia por cima dos cartões
        const atTop = local ? Math.max(0, 1 - es * 2) : from === stops[0] ? 1 - es : 0;
        shadow.material.opacity = free * atTop * clamp(1 - drop * 1.5) * 0.85;
        // celular: só redesenha quando algo muda (entrada, tampa, voo); parado não gasta nada
        const key = local ? `${k.toFixed(3)}|${open.toFixed(3)}|${es.toFixed(4)}|${atTop.toFixed(3)}|${themeKey}|${langKey}` : "";
        if (!local || key !== lastKey) { renderer.render(scene, camera); lastKey = key; }
        if (!marked && enterAt >= 0) { marked = true; canvas.dataset.on = ""; page?.setAttribute("data-notebook", "on"); }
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
