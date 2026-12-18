"use client";

import RevealText from "./components/reveal-text";
import ProcessStage from "./components/process-stage";
import { projects } from "./data/projects";
import { L, useT } from "./i18n/use-lang";
import styles from "./home-sections.module.css";
import { Icon } from "./projetos/[slug]/case-icons";


// Sites públicos que ainda não têm um registro no catálogo.
const publicSitesOutsideCatalog = [
  "https://mayk0n.web.app",
];

const liveSiteCount = new Set([
  ...projects
    .filter((project) => project.status === "no-ar" && project.liveUrl)
    .map((project) => project.liveUrl),
  ...publicSitesOutsideCatalog,
].map((url) => new URL(url).origin)).size;

// Números reais passados pelo usuário (não troque sem ele). 2026-12-18: cria projetos há 4 anos, em escada
// (Excel → Power BI → automação com Python → sites) e dá aula há 4 anos.
const proof = [
  // Ordem pedida pelo usuário (2026-12-18): recrutador > cliente de sites e sistemas > aluno.
  // Legendas curtas, de duas ou três palavras, como no modelo que o usuário mostrou (ícone e número ficam).
  // em = largura da legenda em em (medida no Chromium) + folga: a letra só diminui se aquela legenda não couber.
  { icon: "dashboard", value: 4, text: L("Anos de experiência", "Years of experience"), em: L(9.5, 9.25) },
  { icon: "code", title: L("Full stack", "Full stack"), text: L("Front-end e back-end", "Front end and back end"), em: L(10.25, 11.2) },
  // pedido do usuário: mostrar "+5" (a conta dá 6, ver liveSiteCount; fica como piso, sem prometer o número exato)
  { icon: "globe", value: Math.min(5, liveSiteCount), text: L("Projetos no ar", "Projects live"), em: L(6.7, 5.9) },
  { icon: "leader", title: L("Ex-coordenador", "Former coordinator"), text: L("Escola profissionalizante", "Vocational school"), em: L(11.65, 8.4) },
  { icon: "learning", value: 50, text: L("Alunos formados", "Students trained"), em: L(8.05, 7.95) },
];

// Os números aparecem já no valor final (sem contar a partir do zero); a entrada dos cartões fica em home-motion.js.
export function HomeProof() {
  const t = useT();
  return (
    <section className={styles.proof} aria-label={t("Em números", "In numbers")}>
      <ul className={styles.proofList} role="list">
        {proof.map((item) => (
          <li key={item.icon}>
            {/* ícone com número e legenda, cada um centralizado no cartão */}
            <div className={styles.proofBody}>
              <div className={styles.proofHead}>
                <Icon name={item.icon} className={styles.proofIcon} />
                {item.title ? (
                  <strong className={styles.proofRole}>{t(item.title)}</strong>
                ) : (
                  <strong className={styles.proofValue}>
                    <span>{t("+", "")}{item.value}{t("", "+")}</span>
                    {item.unit && <> <small>{t(item.unit)}</small></>}
                  </strong>
                )}
              </div>
              <p style={{ "--em": t(item.em) }}>{t(item.text)}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

// Textos aprovados pelo usuário (2026-12-18): uma ou duas linhas por etapa, para o celular não ficar longo.
const steps = [
  { title: L("Conversa", "Conversation"), text: L("Você me conta o que precisa, sem compromisso.", "Tell me what you need, no strings attached.") },
  { title: L("Proposta", "Proposal"), text: L("Valor fechado e prazo por escrito antes de começar.", "Fixed price and timeline in writing before we start.") },
  { title: L("Desenvolvimento", "Development"), text: L("Entrego em partes e você acompanha cada etapa.", "I deliver in parts and you follow every step.") },
  { title: L("Entrega", "Launch"), text: L("Site no ar, com suporte depois.", "Site live, with support afterwards.") },
];

// Palco animado no computador, lista no celular (components/process-stage.js).
export function HomeProcess() {
  return <ProcessStage steps={steps} />;
}

// Rascunho para o usuário revisar: sem preço nem prazo inventado, só como ele combina as coisas.
const questions = [
  { q: L("Quanto custa?", "How much does it cost?"), a: L("Cada projeto tem valor fechado, combinado depois de uma conversa rápida sobre o que você precisa. Você recebe a proposta com prazo antes de começar, sem surpresa no meio do caminho.", "Every project has a fixed price, agreed after a quick chat about what you need. You get the proposal with a timeline before we start, with no surprises along the way.") },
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
