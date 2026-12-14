"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { INTRO_EVENT } from "./intro-script";

gsap.registerPlugin(ScrollTrigger);

// Rolagem suave (Lenis) no site inteiro, ligada ao relógio do GSAP para o ScrollTrigger andar junto.
// Só com mouse/trackpad: no toque a rolagem continua a do sistema (o iPhone já é suave e o giro do
// notebook usa toque). Nunca com "reduzir movimento". A rolagem continua sendo a da janela
// (window.scrollY), então sticky, eventos de scroll e o voo do notebook seguem iguais.
// Fica em window.__lenis para quem rola por código (barra lateral: case-rail.js).
export default function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (reduce.matches || !fine.matches) return undefined;

    const html = document.documentElement;
    const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 0.95, anchors: { offset: -24 }, autoRaf: false });
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Durante a abertura (data-intro="on") a página fica travada; solta quando a cortina sobe
    // (evento) ou quando o temporizador de segurança do <head> tira o atributo.
    const start = () => { if (html.getAttribute("data-intro") !== "on") lenis.start(); };
    const observer = new MutationObserver(start);
    if (html.getAttribute("data-intro") === "on") {
      lenis.stop();
      window.addEventListener(INTRO_EVENT, start);
      observer.observe(html, { attributes: true, attributeFilter: ["data-intro"] });
    }

    return () => {
      observer.disconnect();
      window.removeEventListener(INTRO_EVENT, start);
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      if (window.__lenis === lenis) delete window.__lenis;
    };
  }, []);

  return null;
}
