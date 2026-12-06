"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { onIntroReveal } from "./intro-script";
import homeStyles from "../page.module.css";
import styles from "../projetos/projects.module.css";

gsap.registerPlugin(ScrollTrigger);

// Animações da página "Meus projetos", no mesmo estilo da home.
export default function ProjectsMotion() {
  useEffect(() => {
    const root = document.querySelector("[data-projects-motion]");
    if (!root) return undefined;

    const media = gsap.matchMedia();
    let stopWaiting = () => {};

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const context = gsap.context(() => {
        const find = (selector) => root.querySelector(selector);
        const hero = find(`.${styles.projectsHero}`);

        // Pausada até a cortina da abertura subir (site-intro.js).
        const entrance = gsap.timeline({ paused: true, defaults: { ease: "power4.out" } })
          .from(find(`.${homeStyles.header}`), { y: -18, autoAlpha: 0, duration: 0.6 }, 0)
          .from(hero.querySelector(`.${homeStyles.kicker}`), { x: -20, autoAlpha: 0, duration: 0.55 }, 0.15)
          .fromTo(
            gsap.utils.toArray("#projects-title [data-motion-line]", root),
            { yPercent: 115, autoAlpha: 0, rotationX: 7, transformOrigin: "50% 100%" },
            { yPercent: 0, autoAlpha: 1, rotationX: 0, duration: 1, stagger: 0.12 },
            0.25,
          )
          .from(hero.querySelectorAll(":scope > p:not(:first-child), :scope > span"), { y: 20, autoAlpha: 0, stagger: 0.1, duration: 0.7 }, 0.62)
          .from(find(`.${homeStyles.filterControls}`), { y: 16, autoAlpha: 0, duration: 0.6, clearProps: "transform" }, 0.85);
        stopWaiting = onIntroReveal(() => entrance.play());

        // Cartões "distribuídos": uma vez só, ao abrir a página (junto com a entrada do topo), todos de uma vez,
        // chegando de baixo e de longe, deitados e um pouco tortos, como cartas na mesa. Ao rolar já está tudo no lugar;
        // trocar o filtro não repete (só o fade do CSS). A perspectiva vem da lista (.caseList).
        const cards = gsap.utils.toArray("[data-motion-project]", root);
        gsap.set(cards, { opacity: 0, y: 180, z: -500, rotationX: -55, rotationZ: (index) => (index % 2 === 0 ? -8 : 8), transformOrigin: "50% 100%" });
        entrance.to(cards, { opacity: 1, y: 0, z: 0, rotationX: 0, rotationZ: 0, duration: 1, stagger: 0.08, ease: "expo.out", clearProps: "transform,opacity" }, 0.7);
      }, root);
      return () => context.revert();
    });

    // Inclinação 3D leve no hover, sem brilho: o cartão vira um pouco para o mouse e sobe de leve (z),
    // e o print de dentro anda um pouco ao contrário (profundidade). Delegação de eventos: continua
    // funcionando nos cards novos que aparecem quando o filtro de tecnologia muda.
    media.add("(min-width: 900px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const tilts = new Map();
      const tiltFor = (card) => {
        if (!tilts.has(card)) {
          tilts.set(card, {
            x: gsap.quickTo(card, "rotationX", { duration: 0.45, ease: "power3.out" }),
            y: gsap.quickTo(card, "rotationY", { duration: 0.45, ease: "power3.out" }),
            z: gsap.quickTo(card, "z", { duration: 0.45, ease: "power3.out" }),
            image: card.querySelector("img"),
          });
        }
        return tilts.get(card);
      };
      const move = (event) => {
        const card = event.target.closest?.("[data-motion-project]");
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const tilt = tiltFor(card);
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        // cartões largos (linhas de ~1180px) giram menos no eixo Y, senão a ponta "foge" demais
        const wide = Math.min(1, 480 / rect.width);
        tilt.x(-py * 5);
        tilt.y(px * 8 * wide);
        tilt.z(10);
        if (tilt.image) gsap.to(tilt.image, { x: -px * 6, y: -py * 4, scale: 1.04, duration: 0.5, ease: "power3.out", overwrite: "auto" });
      };
      const leave = (event) => {
        const card = event.target.closest?.("[data-motion-project]");
        if (!card || card.contains(event.relatedTarget)) return;
        const tilt = tiltFor(card);
        tilt.x(0);
        tilt.y(0);
        tilt.z(0);
        if (tilt.image) gsap.to(tilt.image, { x: 0, y: 0, scale: 1, duration: 0.6, ease: "power3.out", overwrite: "auto" });
      };
      root.addEventListener("pointermove", move);
      root.addEventListener("pointerout", leave);
      return () => {
        root.removeEventListener("pointermove", move);
        root.removeEventListener("pointerout", leave);
        tilts.forEach((tilt) => { tilt.x.tween?.kill(); tilt.y.tween?.kill(); tilt.z.tween?.kill(); if (tilt.image) gsap.set(tilt.image, { clearProps: "transform" }); });
      };
    });

    // O filtro muda a altura da lista: recalcula as posições dos gatilhos de scroll.
    const catalog = root.querySelector(`.${styles.catalogSection}`);
    const observer = catalog ? new ResizeObserver(() => ScrollTrigger.refresh()) : null;
    if (catalog) observer.observe(catalog);

    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    return () => {
      observer?.disconnect();
      stopWaiting();
      media.revert();
    };
  }, []);

  return null;
}
