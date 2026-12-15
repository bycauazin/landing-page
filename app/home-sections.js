"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import RevealText from "./components/reveal-text";
import ProcessStage from "./components/process-stage";
import { onIntroReveal } from "./components/intro-script";
import { projects } from "./data/projects";
import { L, useT } from "./i18n/use-lang";
import { Icon } from "./projetos/[slug]/case-icons";
import styles from "./home-sections.module.css";


// Sites públicos que ainda não têm um registro no catálogo.
const publicSitesOutsideCatalog = [
  "https://va-festas-rj.vercel.app",
  "https://mayk0n.web.app",
];

const liveSiteCount = new Set([
  ...projects
    .filter((project) => project.status === "no-ar" && project.liveUrl)
    .map((project) => project.liveUrl),
  ...publicSitesOutsideCatalog,
].map((url) => new URL(url).origin)).size;

const proof = [
  {
    icon: "dashboard",
    value: 2,
    unit: L("anos", "years"),
    text: L("Sites e dashboards", "Websites and dashboards"),
  },
  {
    icon: "teaching",
    value: 4,
    unit: L("anos", "years"),
    text: L("Como professor", "As a teacher"),
  },
  { icon: "learning", value: 50, text: L("Alunos formados", "Students trained") },
  {
    icon: "leader",
    title: L("Ex-coordenador", "Former coordinator"),
    text: L("Escola profissionalizante", "Vocational training school"),
  },
  // pedido do usuário: mostrar "+5" (a conta dá 6, ver liveSiteCount; fica como piso, sem prometer o número exato)
  { icon: "globe", value: Math.min(5, liveSiteCount), text: L("Sites no ar", "Live websites") },
];

export function HomeProof() {
  const t = useT();
  const ref = useRef(null);

  // Contador que sobe de 0 quando os cartões aparecem. O número final já está no HTML.
  // Eles ficam no topo: o contador espera a cortina da abertura subir e começa junto com a entrada
  // dos cartões (home-motion.js, ~1,15 s depois). Se estiverem fora da tela (celular), espera chegar nela.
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
      let revealedAt = 0;
      const observer = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        const delay = Math.max(0, 1.15 - (performance.now() - revealedAt) / 1000);
        counters.forEach((el) => {
          const state = { n: 0 };
          tweens.push(gsap.to(state, { n: Number(el.dataset.count), delay, duration: 1.4, ease: "power3.out", onUpdate: () => { el.textContent = String(Math.round(state.n)); } }));
        });
      });
      const stopWaiting = onIntroReveal(() => { revealedAt = performance.now(); observer.observe(root); });
      return () => { stopWaiting(); observer.disconnect(); tweens.forEach((tw) => tw.kill()); counters.forEach((el) => { el.textContent = el.dataset.count; }); };
    });
    return () => media.revert();
  }, []);

  return (
    <section className={styles.proof} ref={ref} aria-label={t("Em números", "In numbers")}>
      <ul className={styles.proofList} role="list">
        {proof.map((item) => (
          <li key={item.icon}>
            <Icon name={item.icon} className={styles.proofIcon} />
            {item.title ? (
              <strong className={styles.proofRole}>{t(item.title)}</strong>
            ) : (
              <strong className={styles.proofValue}>
                <span>{!item.exact && t("+", "")}<span data-count={item.value}>{item.value}</span>{!item.exact && t("", "+")}</span>
                {item.unit && <> <small>{t(item.unit)}</small></>}
              </strong>
            )}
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
