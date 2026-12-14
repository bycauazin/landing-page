"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Frase que "acende" palavra por palavra no começo do "Sobre mim". NÃO fica presa à rolagem (pedido do usuário:
// ficava apagada enquanto ele lia): quando a frase chega na metade da tela, acende inteira sozinha, rápido, uma vez.
// O texto inteiro fica no HTML (leitor de tela e sem JS leem normal);
// com "reduzir movimento" as palavras já aparecem acesas.
export default function ScrubWords({ text, className, as: Tag = "p" }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const words = el.querySelectorAll("[data-word]");
      const tween = gsap.fromTo(words, { opacity: 0.16 }, {
        opacity: 1,
        ease: "power1.out",
        duration: 0.35,
        stagger: 0.025,
        scrollTrigger: { trigger: el, start: "top 50%", once: true },
      });
      return () => tween.scrollTrigger?.kill();
    });
    return () => media.revert();
  }, [text]);

  const words = text.split(" ");
  return (
    <Tag ref={ref} className={className}>
      {words.map((word, index) => (
        <span data-word="" key={`${index}-${word}`}>{word}{index < words.length - 1 ? " " : ""}</span>
      ))}
    </Tag>
  );
}
