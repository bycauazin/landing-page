"use client";

import { useEffect, useState } from "react";
import BrandLogo from "./brand-logo";
import { INTRO_EVENT, INTRO_KEY } from "./intro-script";
import styles from "./site-intro.module.css";

// Abertura do site: a logo aparece no centro, "BC" é digitado, vira "<bycauãzin/>" (fonte da marca) e a tela
// inteira sobe reta mostrando a página (~2 s no total; no máximo ~2,5 s se a página demorar a carregar). Só roda quando o script do <head> marcou data-intro="on"
// (uma vez por sessão, sem prefers-reduced-motion). Clique ou qualquer tecla pula.

// Cada quadro é a palavra naquele instante: [posição, letra]. A posição é a key do React.
// Se a letra de uma posição muda (B → b), ela gira. Uma posição nova entra digitada.
const word = (text) => text.split("").map((ch, i) => [["b", "y", "c", "a1", "u", "a2", "z", "i", "n"][i], ch]);
const brand = "bycauãzin";
const FRAMES = [
  [340, [["b", "B"]]],
  [425, [["b", "B"], ["c", "C"]]],
  [650, [["b", "b"], ["c", "C"]]],
  [695, [["b", "b"], ["c", "c"]]],
  [765, word("byc")],
  ...[4, 5, 6, 7, 8, 9].map((length, i) => [822 + i * 28, word(brand.slice(0, length))]),
  [1000, [["lt", "<"], ...word(brand)]],
  [1050, [["lt", "<"], ...word(brand), ["end", "/>"]]],
];
const TYPE_AT = 280;     // a logo sobe e a linha de digitação aparece
const DONE_AT = 1080;    // marca completa: entra a legenda
const LIFT_AT = 1400;    // a tela começa a subir (espera o load da página, se ainda não terminou)
const LIFT_MS = 500;     // igual à transição de .intro[data-phase="lift"]
const MAX_WAIT = 420;    // espera máxima pelo load depois de LIFT_AT: termina em até ~2,5 s

export default function SiteIntro() {
  const [phase, setPhase] = useState("logo");
  const [frame, setFrame] = useState(-1);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    // Sem data-intro o CSS já esconde a camada (display: none); não há o que animar.
    if (root.getAttribute("data-intro") !== "on") return undefined;
    window.__introMounted = true; // daqui em diante o pulo é daqui (o script do <head> para de agir)

    const timers = [];
    // A cortina aparece no primeiro quadro (script do <head>), mas o React monta depois (~0,5-1 s).
    // A digitação é comprimida pelo tempo que já passou, para a abertura terminar perto de 2 s desde o início.
    const pace = Math.min(1, Math.max(0.55, (LIFT_AT - performance.now()) / LIFT_AT));
    const at = (ms, fn) => timers.push(setTimeout(fn, ms * pace));
    let lifted = false;

    const lift = () => {
      if (lifted) return;
      lifted = true;
      timers.forEach(clearTimeout);
      setFrame(FRAMES.length - 1);
      setPhase("lift");
      try { sessionStorage.setItem(INTRO_KEY, "1"); } catch {}
      root.setAttribute("data-intro", "reveal");
      window.dispatchEvent(new Event(INTRO_EVENT));
      setTimeout(() => {
        root.removeAttribute("data-intro");
        setGone(true);
      }, LIFT_MS + 60);
    };

    at(TYPE_AT, () => setPhase("type"));
    FRAMES.forEach(([ms], index) => at(ms, () => setFrame(index)));
    at(DONE_AT, () => setPhase("done"));
    at(LIFT_AT, () => {
      if (document.readyState === "complete") lift();
      else window.addEventListener("load", lift, { once: true });
    });
    at(LIFT_AT + MAX_WAIT, lift); // não espera o load para sempre: no máximo ~2,5 s de abertura

    const skip = (event) => {
      if (event.type === "keydown" && ["Shift", "Control", "Alt", "Meta"].includes(event.key)) return;
      lift();
    };
    window.addEventListener("pointerdown", skip);
    window.addEventListener("keydown", skip);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("load", lift);
      window.removeEventListener("pointerdown", skip);
      window.removeEventListener("keydown", skip);
    };
  }, []);

  if (gone) return null;

  const letters = frame >= 0 ? FRAMES[frame][1] : [];
  const before = new Map(frame > 0 ? FRAMES[frame - 1][1] : []);

  return (
    <div className={styles.intro} data-phase={phase} data-site-intro="" aria-hidden="true">
      <span className={styles.corner}>~/{brand}</span>
      <div className={styles.stack}>
        <div className={styles.markWrap}>
          <BrandLogo className={styles.mark} size={132} />
        </div>
        <p className={styles.word}>
          {letters.map(([slot, ch]) => (
            <span key={slot} className={slot === "b" || slot === "y" ? styles.by : slot === "lt" || slot === "end" ? styles.tag : undefined}>
              <span key={ch} className={before.has(slot) && before.get(slot) !== ch ? styles.flip : before.has(slot) ? undefined : styles.enter}>{ch}</span>
            </span>
          ))}
          <span className={styles.caret} />
        </p>
        {/* a abertura aparece antes do React: os dois idiomas vão no HTML e o CSS mostra o do data-lang */}
        <p className={styles.tagline}><span data-pt="">{"// desenvolvedor & professor"}</span><span data-en="">{"// developer & teacher"}</span></p>
      </div>
      <span className={styles.hint}><span data-pt="">clique para pular</span><span data-en="">click to skip</span></span>
      <span className={styles.progress} />
    </div>
  );
}
