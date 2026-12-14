"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import RevealText from "./components/reveal-text";
import ProcessStage from "./components/process-stage";
import { L, useT } from "./i18n/use-lang";
import styles from "./home-sections.module.css";


// Números reais passados pelo usuário em 2026-12-14 (não inventar nem arredondar para cima):
// dá aula desde os 18, ex-coordenador de escola de cursos, mais de 50 alunos FORMADOS por ele
// (são mais de 100, ele preferiu 50), mais de 5 projetos no ar. Texto em primeira pessoa, como ele fala.
const proof = [
  { prefix: L("desde os", "since I was"), value: 18, suffix: "", text: L("dando aula. No caminho, ainda virei coordenador de uma escola de cursos.", "teaching. Along the way, I even became the coordinator of a training school.") },
  { value: 50, suffix: "+", text: L("alunos que eu já formei em programação e análise de dados.", "students I've already trained in programming and data analysis.") },
  { value: 5, suffix: "+", text: L("projetos no ar, com link para ver funcionando.", "projects live, with a link to see them working.") },
];

export function HomeProof() {
  const t = useT();
  const ref = useRef(null);

  // Contador que sobe de 0 quando a faixa entra na tela. O número final já está no HTML.
  // IntersectionObserver (e não ScrollTrigger): o topo muda de altura depois que o notebook 3D
  // assume o lugar da foto, e uma posição medida antes disparava tarde demais no celular.
  useEffect(() => {
    const root = ref.current;
    if (!root) return undefined;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const counters = [...root.querySelectorAll("[data-count]")];
      counters.forEach((el) => { el.textContent = "0"; });
      const tweens = [];
      const observer = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        counters.forEach((el) => {
          const state = { n: 0 };
          tweens.push(gsap.to(state, { n: Number(el.dataset.count), duration: 1.4, ease: "power3.out", onUpdate: () => { el.textContent = String(Math.round(state.n)); } }));
        });
      }, { rootMargin: "0px 0px -12% 0px" });
      observer.observe(root);
      return () => { observer.disconnect(); tweens.forEach((tw) => tw.kill()); counters.forEach((el) => { el.textContent = el.dataset.count; }); };
    });
    return () => media.revert();
  }, []);

  return (
    <section className={styles.proof} ref={ref} aria-label={t("Em números", "In numbers")}>
      <ul className={styles.proofList}>
        {proof.map((item) => (
          <li key={item.value}>
            <strong className={styles.proofValue}>{item.prefix ? <small>{t(item.prefix)}</small> : <small className={styles.proofSpacer} aria-hidden="true">&nbsp;</small>}<span data-count={item.value}>{item.value}</span>{item.suffix}</strong>
            <p>{t(item.text)}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

// Rascunho para o usuário revisar: é como ele trabalha, então ele confirma cada passo.
const steps = [
  { title: L("Conversa", "Conversation"), text: L("Você conta o que trava no dia a dia. Eu pergunto até entender o problema, não só a tela que você imaginou.", "You tell me what slows your day down. I ask until I understand the problem, not just the screen you pictured.") },
  { title: L("Proposta", "Proposal"), text: L("Escopo, prazo e valor por escrito, antes de começar.", "Scope, timeline and price in writing, before anything starts.") },
  { title: L("Construção", "Building"), text: L("Entrego em partes que você já consegue testar, com link no ar desde cedo.", "I deliver in pieces you can already test, with a live link early on.") },
  { title: L("Entrega e suporte", "Launch and support"), text: L("Publico, explico como usar e continuo por perto para os ajustes.", "I publish it, show you how to use it and stay around for adjustments.") },
];

// Palco animado no computador, lista no celular (components/process-stage.js).
export function HomeProcess() {
  return <ProcessStage steps={steps} />;
}

// Rascunho para o usuário revisar: sem preço nem prazo inventado, só como ele combina as coisas.
const questions = [
  { q: L("Quanto custa?", "How much does it cost?"), a: L("Depende do tamanho do projeto. Depois da primeira conversa eu mando uma proposta com valor e prazo fechados.", "It depends on the size of the project. After our first conversation I send a proposal with a fixed price and timeline.") },
  { q: L("Quanto tempo leva?", "How long does it take?"), a: L("O prazo vai na proposta, junto com o valor. No meio do caminho você já recebe partes funcionando para testar.", "The timeline comes in the proposal, along with the price. Along the way you get working pieces to test.") },
  { q: L("Preciso entender de programação?", "Do I need to know how to code?"), a: L("Não. Você explica o problema com as suas palavras e eu traduzo isso em sistema.", "No. You explain the problem in your own words and I turn it into a system.") },
  { q: L("Depois de pronto, tem suporte?", "Is there support after launch?"), a: L("Tem. Ajustes e dúvidas logo depois da entrega fazem parte. Para manutenção contínua, a gente combina uma mensalidade, como no caixa da barbearia.", "Yes. Adjustments and questions right after launch are included. For ongoing maintenance we agree on a monthly fee, like the barbershop till.") },
];

export function HomeFaq() {
  const t = useT();
  return (
    <section className={styles.section} id="perguntas" aria-labelledby="faq-title" data-rail={t("Perguntas", "Questions")} data-rail-icon="user">
      <RevealText id="faq-title" className={styles.title} label={t("Perguntas comuns", "Common questions")} lines={t([<span key="faq">Perguntas <em>comuns</em></span>], [<span key="faq">Common <em>questions</em></span>])} />
      <div className={styles.faq}>
        {questions.map((item, index) => (
          <details key={index}>
            <summary>{t(item.q)}<span aria-hidden="true" /></summary>
            <p>{t(item.a)}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
