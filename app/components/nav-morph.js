"use client";

import { useEffect } from "react";

// Barra de cima que muda com a rolagem (home e /projetos): no topo fica larga e solta; ao rolar
// encolhe para uma pílula de vidro no centro e continua sempre na tela (data-nav="compact" no <html>;
// o visual e as transições ficam no CSS da página).
export default function NavMorph() {
  useEffect(() => {
    const html = document.documentElement;
    let raf = 0;

    const update = () => {
      raf = 0;
      html.dataset.nav = window.scrollY > 40 ? "compact" : "top";
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      delete html.dataset.nav;
    };
  }, []);

  return null;
}
