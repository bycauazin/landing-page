"use client";

import { flushSync } from "react-dom";

/*
 * Troca "em círculo", como no Telegram (circular reveal): o navegador tira uma foto da página,
 * aplica a mudança e mostra a versão nova num círculo que cresce a partir do botão clicado.
 * Usa a View Transitions API; sem ela (ou com "reduzir movimento"), a troca é na hora.
 * `update` muda o DOM e avisa o React; flushSync garante que a foto nova já tem os textos/cores novos.
 */
export function revealFrom(event, update) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduced) {
    update();
    return;
  }

  // Centro do círculo: o botão clicado (pelo teclado, o centro do botão; sem botão, o canto de cima).
  const button = event?.currentTarget?.getBoundingClientRect?.();
  const x = event?.clientX || (button ? button.left + button.width / 2 : innerWidth - 40);
  const y = event?.clientY || (button ? button.top + button.height / 2 : 40);
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  const root = document.documentElement;
  root.setAttribute("data-reveal", "");
  const transition = document.startViewTransition(() => flushSync(update));
  transition.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 620, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    })
    .catch(() => {});
  transition.finished.finally(() => root.removeAttribute("data-reveal"));
}
