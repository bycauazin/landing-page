"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RevealText from "./reveal-text";
import { useT } from "../i18n/use-lang";
import styles from "./process-stage.module.css";

gsap.registerPlugin(ScrollTrigger);

const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
);

/**
 * "Como eu trabalho" em cartões (sem prender a rolagem): cada passo é um cartão com o texto em cima
 * e uma janelinha de navegador embaixo, com a tela daquele passo (conversa, proposta, construção, no ar).
 * Quando o cartão entra na tela, o conteúdo da janelinha aparece em sequência (uma vez só).
 * Com "reduzir movimento" tudo já aparece pronto. As telas são ilustração (sem dados de cliente real).
 */
export default function ProcessStage({ steps }) {
  const t = useT();
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray("[data-card]", root).forEach((card, index) => {
        gsap.timeline({ scrollTrigger: { trigger: card, start: "top 85%", once: true } })
          .from(card, { y: 50, autoAlpha: 0, duration: 0.7, ease: "power3.out", delay: (index % 2) * 0.12 })
          .from(card.querySelectorAll("[data-pop]"), { y: 16, autoAlpha: 0, scale: 0.96, stagger: 0.16, duration: 0.42, ease: "power2.out" }, "-=0.2");
      });
    });
    return () => media.revert();
  }, [steps]);

  const scenes = [
    // 1. conversa
    <div className={`${styles.scene} ${styles.chat}`} key="chat">
      <p className={styles.sceneLabel}>WhatsApp</p>
      <p className={`${styles.bubble} ${styles.them}`} data-pop="">{t("Oi, Cauã! Toda semana eu perco uma tarde copiando planilha.", "Hi Cauã! Every week I lose an afternoon copying spreadsheets.")}</p>
      <p className={`${styles.bubble} ${styles.me}`} data-pop="">{t("Me mostra como você faz hoje? Passo a passo.", "Can you show me how you do it today? Step by step.")}</p>
      <p className={`${styles.bubble} ${styles.them}`} data-pop="">{t("Mando um vídeo da tela agora.", "I'll send a screen recording now.")}</p>
    </div>,
    // 2. proposta
    <div className={`${styles.scene} ${styles.doc}`} key="doc">
      <p className={styles.sceneLabel}>{t("Proposta", "Proposal")}</p>
      {[t("O que entra e o que fica de fora", "What's in and what's out"), t("Prazo por etapa", "Timeline per stage"), t("Valor fechado", "Fixed price")].map((item) => (
        <p className={styles.checkRow} data-pop="" key={item}><span><Check /></span>{item}</p>
      ))}
      <p className={styles.signRow} data-pop=""><span>{t("Aprovado", "Approved")}</span></p>
    </div>,
    // 3. construção
    <div className={`${styles.scene} ${styles.build}`} key="build">
      <p className={styles.sceneLabel}>{t("Em construção", "In progress")}</p>
      <pre className={styles.code}>
        <code data-pop=""><b>const</b> vendas = <b>await</b> buscarVendas(semana);</code>
        <code data-pop=""><b>await</b> enviarNoTelegram(somar(vendas));</code>
        <code data-pop="" className={styles.comment}>{t("// pronto: sem copiar planilha", "// done: no more copying")}</code>
      </pre>
      <div className={styles.progress} data-pop=""><span>{t("Parte 2 de 4 no ar para testar", "Part 2 of 4 live for testing")}</span><i><b /></i></div>
    </div>,
    // 4. no ar
    <div className={`${styles.scene} ${styles.live}`} key="live">
      <p className={styles.liveBadge} data-pop=""><i />{t("No ar", "Live")}</p>
      <div className={styles.liveBars} data-pop="">{[42, 68, 55, 80, 62, 94, 74].map((h, i) => <span key={i} style={{ height: `${h}%` }} />)}</div>
      <p className={styles.toast} data-pop=""><span><Check /></span>{t("Relatório enviado sozinho às 18h", "Report sent automatically at 6 pm")}</p>
    </div>,
  ];

  return (
    <section className={styles.process} ref={ref} id="processo" aria-labelledby="process-title" data-rail={t("Como eu trabalho", "How I work")} data-rail-icon="flow">
      <RevealText id="process-title" className={styles.title} label={t("Como eu trabalho", "How I work")} lines={t([<span key="work">Como eu <em>trabalho</em></span>], [<span key="work">How I <em>work</em></span>])} />
      <ol className={styles.cards}>
        {steps.map((step, index) => (
          <li className={styles.card} data-card="" key={index}>
            <div className={styles.cardHead}>
              <span className={styles.stepNumber} aria-hidden="true">{index + 1}</span>
              <div>
                <h3>{t(step.title)}</h3>
                <p>{t(step.text)}</p>
              </div>
            </div>
            <div className={styles.window} aria-hidden="true">
              <div className={styles.chrome}><i /><i /><i /></div>
              {scenes[index]}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
