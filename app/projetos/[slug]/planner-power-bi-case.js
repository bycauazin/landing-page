import Link from "next/link";
import CaseGallery from "./case-gallery";
import CaseHeader from "./case-header";
import { Icon, SectionIcon } from "./case-icons";
import { LeadQuote, Pipeline, ReadingGuide } from "./case-shared";
import CaseFloatingActions from "./case-floating-actions";
import styles from "./planner-power-bi-case.module.css";

// Demonstração com dados fictícios, publicada em public/demos/ (abre direto na visão Conformidade).
const demoUrl = "/demos/gestao-de-tarefas.html#conformidade";

const oldProcess = [{ icon: "list", label: "Tarefas do dia" }, { icon: "user", label: "Anotadas à mão" }, { icon: "file", label: "Planilhas Excel" }, { icon: "alert", label: "Visão atrasada" }];

// A história do projeto, na ordem em que aconteceu.
const evolution = [{ icon: "file", label: "Planilhas à mão" }, { icon: "flow", label: "Power Automate" }, { icon: "chart", label: "Power BI" }, { icon: "screen", label: "Painel web" }, { icon: "history", label: "Coleta com histórico" }];

const solutionFlow = [{ icon: "list", label: "Planner", note: "Onde as tarefas vivem" }, { icon: "plug", label: "Microsoft Graph", note: "Lê planos e tarefas" }, { icon: "flow", label: "Power Automate", note: "Roda todo dia" }, { icon: "folder", label: "SharePoint", note: "Guarda os JSON" }, { icon: "chart", label: "Power BI", note: "Mostra os indicadores" }];

// Sete passos: o último (o painel recebendo os dados) ocupa a linha toda, em destaque.
const automationSequence = [
  ["clock", "Todo dia, pela manhã", "O fluxo começa sozinho e acessa o ambiente Microsoft."],
  ["users", "Grupos e planos", "Busca os planos ligados às tarefas da operação."],
  ["list", "Buckets e tarefas", "Coleta as tarefas e o contexto de cada uma."],
  ["user", "Responsáveis", "Liga cada tarefa às pessoas responsáveis."],
  ["layers", "Organização", "Status, prazo, atraso e plano no mesmo formato."],
  ["folder", "JSON no SharePoint", "Os arquivos ficam numa pasta, prontos para o painel."],
  ["chart", "O dashboard atualizado", "O Power BI lê essa base e os indicadores se atualizam sem ninguém anotar nada."],
];

// Telas da demonstração do painel (dados fictícios gerados no navegador).
const dashboardScreens = [
  { src: "/project-images/planner/conformidade-graficos.jpg?v=2", label: "Conformidade", icon: "chart", caption: "Tarefas sem prazo, sem responsável e em atraso, por plano e por pessoa." },
  { src: "/project-images/planner/conformidade-lista.jpg?v=2", label: "Listagens", icon: "list", caption: "A lista de cada problema, com filtros e busca pelo nome da tarefa." },
  { src: "/project-images/planner/acompanhamento-individual.jpg?v=2", label: "Individual", icon: "user", caption: "O andamento de cada pessoa: não iniciadas, em andamento, concluídas e atrasos." },
];

// Por dentro do painel web.
const panelDetails = [
  ["filter", "Filtros em cascata", "Como os segmentadores do Power BI: cada lista mostra só o que combina com os outros filtros. Clicar numa barra filtra o painel inteiro."],
  ["layers", "Cada parte por conta própria", "Filtros, indicadores e tabela carregam separados. Se uma parte falha, ela avisa e oferece tentar de novo; as outras continuam na tela."],
  ["refresh", "Cliques rápidos sem bagunça", "Cada requisição pode ser cancelada, e respostas atrasadas de filtros antigos são descartadas. O painel não mistura dados."],
  ["shield", "Texto da tarefa não vira código", "A tela é montada sem innerHTML. O que vem das tarefas é tratado sempre como texto."],
  ["eye", "Dá para usar no teclado", "Abas navegáveis pelas setas, status anunciados para leitores de tela e o gráfico mensal com os valores também em lista."],
  ["check", "Testes automatizados", "O front-end do painel tem uma bateria de testes em Jest: filtros, paginação, falhas por região, acessibilidade e a conversa com o Moodle."],
];

// A coleta nova, em Node.js, guarda o histórico de cada tarefa.
const historyFeatures = [
  ["calendar", "Prazos replanejados", "Mostra as tarefas cujo prazo foi mudado depois de definido."],
  ["clock", "Paradas há mais de 30 dias", "Encontra as tarefas em aberto que não andam há mais de um mês."],
  ["history", "Linha do tempo de cada tarefa", "As mudanças de cada tarefa, em ordem, para entender como ela chegou aonde está."],
];

const capabilityTags = ["Microsoft Planner", "Microsoft Graph", "Power Automate", "SharePoint", "Power BI", "HTML/CSS/JavaScript", "Node.js", "Moodle (iframe)"];

function SectionHeading({ eyebrow, title, id }) {
  return (
    <div className={styles.sectionHeading}>
      <span className={styles.sectionNumber}><SectionIcon label={eyebrow} /></span>
      <div className={styles.sectionTitle}>
        <p>{eyebrow}</p>
        <h2 id={id}>{title}</h2>
      </div>
    </div>
  );
}

export default function PlannerPowerBICase() {
  return (
    <div className={styles.page} id="top">
      <CaseHeader styles={styles} />

      <main>
        <section className={styles.hero} aria-labelledby="case-title">
          <div className={styles.heroMeta}>
            <p>Automação · Dados · Dashboard</p>
            <span>Estudo de caso</span>
          </div>

          <div className={styles.heroGrid}>
            <div>
              <h1 id="case-title">Automação de tarefas<span className={styles.titleTagline}><span className={styles.titleColon}>: </span>das planilhas ao painel de gestão</span></h1>
              <p className={styles.heroSummary}>
                Começou com planilhas Excel preenchidas à mão todo dia. Virou uma coleta automática, um dashboard no Power BI, um painel web dentro do Moodle e, por fim, uma coleta em Node.js que lembra a história de cada tarefa.
              </p>
              <a className={styles.liveLink} href={demoUrl} target="_blank" rel="noreferrer">Abrir o painel de demonstração <span aria-hidden="true">↗</span></a>
            </div>

            <aside className={styles.heroAside}>
              <Pipeline vertical label="Como o projeto evoluiu" steps={evolution} />
            </aside>
          </div>

          <div className={styles.tags} aria-label="Tecnologias do projeto">
            {capabilityTags.map((tag) => (
              <span key={tag}><b aria-hidden="true">◆</b>{tag}</span>
            ))}
          </div>
        </section>

        <ReadingGuide
          className={styles.section}
          highlight={{ icon: "refresh", value: "Zero", text: "planilhas atualizadas à mão: o painel recebe os dados sozinho", href: "#result-title" }}
          minutes={4}
          plain={["As tarefas das equipes eram anotadas à mão em planilhas Excel, todo dia. Dava trabalho, e saber o que estava atrasado dependia de alguém ter preenchido tudo certinho.", "Automatizei a coleta, montei o dashboard no Power BI e depois refiz o painel como uma página web, dentro do Moodle. A versão mais nova da coleta, em Node.js, guarda o histórico: mostra prazos replanejados e tarefas paradas há mais de 30 dias."]}
          plainLink={{ label: "Ver o painel", href: "#dashboard-title" }}
          technical={["Power Automate + Microsoft Graph lendo planos, buckets e tarefas", "JSON numa biblioteca do SharePoint como camada intermediária", "Painel em HTML, CSS e JavaScript puro, embutido no Moodle por iframe", "API em Node.js/Express com filtros em cascata, paginação e busca no servidor", "Coleta nova em Node.js com histórico de cada tarefa"]}
          technicalLink={{ label: "Ir para a solução", href: "#architecture-title" }}
        />

        <LeadQuote text="Da planilha anotada à mão a um painel que lembra a história de cada tarefa, um passo de cada vez." />

        <nav className={styles.caseNav} aria-label="Etapas do estudo de caso">
          {[
            ["Problema", "problem-title"],
            ["Primeira abordagem", "approach-title"],
            ["Solução", "architecture-title"],
            ["Painel", "dashboard-title"],
            ["Histórico", "history-title"],
            ["Resultado", "result-title"],
          ].map(([label, target]) => (
            <a href={`#${target}`} key={target}><span><Icon label={label} /></span><strong>{label}</strong><b aria-hidden="true"><Icon name="down" /></b></a>
          ))}
        </nav>

        <section className={styles.section} aria-labelledby="problem-title">
          <SectionHeading eyebrow="O problema" title="Planilhas preenchidas à mão, todo dia" id="problem-title" />
          <div className={styles.mainCopy}>
            <p>No começo, o acompanhamento das tarefas era anotado à mão em planilhas Excel, todos os dias: o que cada um tinha, o prazo, o que andou.</p>
            <p>Resultado: trabalho repetido todo dia e uma visão que podia não bater com a realidade. Se alguém esquecia de preencher, a tarefa atrasada simplesmente não aparecia.</p>
          </div>
          <Flow label="Como era" items={oldProcess} />
        </section>

        <section className={styles.section} aria-labelledby="approach-title">
          <SectionHeading eyebrow="Primeira abordagem" title="Quando a primeira solução não funciona em produção" id="approach-title" />
          <div className={`${styles.solutionIntro} ${styles.approach}`}>
            <p>A primeira ideia foi o Power BI consultar os dados direto. Funcionou no desenvolvimento, mas não conseguia se atualizar sozinho no Power BI Online, que era justamente o que se precisava.</p>
            <div className={styles.noteBox}>
              <strong>A lição</strong>
              <p>Uma integração não termina quando a consulta funciona: ela precisa continuar rodando em produção sem ninguém mexer.</p>
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="architecture-title">
          <SectionHeading eyebrow="A solução" title="Uma coleta que roda sozinha todo dia" id="architecture-title" />
          <div className={styles.solutionIntro}>
            <p>Com as tarefas no Microsoft Planner, o Power Automate passou a usar o Microsoft Graph para ler planos e tarefas e guardar o resultado em arquivos JSON no SharePoint. O dashboard no Power BI lê esses arquivos, e coleta e visualização ficam separadas.</p>
          </div>
          <Flow label="Como ficou" items={solutionFlow} accent />
          <ol className={styles.operationGrid} aria-label="Etapas do processo automatizado">
            {automationSequence.map(([icon, title, description]) => (
              <li key={title}>
                <span><Icon name={icon} /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.section} aria-labelledby="dashboard-title">
          <SectionHeading eyebrow="O painel" title="Do Power BI para uma página web" id="dashboard-title" />
          <div className={styles.mainCopy}>
            <p>Depois do dashboard em Power BI, migrei a visualização para uma página em HTML, CSS e JavaScript puro, sem framework e sem bibliotecas, que entra no Moodle por iframe e avisa a altura certa para a página não ficar cortada.</p>
            <p>São duas visões. Em <strong>Conformidade</strong>, o que precisa de atenção: tarefas sem prazo, sem responsável e em atraso. Em <strong>Individual</strong>, o andamento de cada pessoa. Uma API em Node.js/Express entrega os filtros, os indicadores e a tabela, com paginação, ordenação e busca feitas no servidor.</p>
          </div>
          <ul className={styles.operationGrid} aria-label="Como o painel funciona por dentro">
            {panelDetails.map(([icon, title, description]) => (
              <li key={title}>
                <span><Icon name={icon} /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className={styles.galleryBlock}>
            <CaseGallery screens={dashboardScreens} host="Gestão de Tarefas" />
            <p className={styles.galleryNote}>Telas da versão de demonstração, com dados fictícios gerados no navegador.</p>
            <p className={styles.demoCta}><a className={styles.liveLink} href={demoUrl} target="_blank" rel="noreferrer">Abrir o painel de demonstração <span aria-hidden="true">↗</span></a></p>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="history-title">
          <SectionHeading eyebrow="Histórico" title="Agora o painel lembra o passado" id="history-title" />
          <div className={styles.mainCopy}>
            <p>A exportação diária mostra como as tarefas estão hoje, mas não conta como chegaram lá. A nova versão da coleta, em Node.js, guarda o histórico de cada tarefa e responde perguntas que antes ficavam sem resposta.</p>
          </div>
          <ol className={styles.operationGrid} aria-label="O que o histórico mostra">
            {historyFeatures.map(([icon, title, description]) => (
              <li key={title}>
                <span><Icon name={icon} /></span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className={styles.section} aria-labelledby="result-title">
          <SectionHeading eyebrow="Resultado" title="Dados que chegam sozinhos, num painel que dá para usar" id="result-title" />
          <div className={styles.resultPanel}>
            <div>
              <p className={styles.kicker}>O que mudou</p>
              <h3>De planilha anotada à mão para um painel com histórico</h3>
              <p>Ninguém mais anota tarefa em planilha. O painel mostra o que está no Planner, os gestores enxergam atrasos e pendências sem sair do Moodle, e o histórico mostra o que foi replanejado ou ficou parado.</p>
            </div>
            <ul>
              <li>Fim das planilhas preenchidas à mão</li>
              <li>Dados atualizados todo dia, sozinhos</li>
              <li>Painel web dentro do Moodle</li>
              <li>Histórico de prazos e tarefas paradas</li>
            </ul>
          </div>
          <ul className={styles.roleLine}>
            <li><Icon name="user" /><span><strong>Minha parte:</strong> a arquitetura, a automação, o painel web e a coleta com histórico.</span></li>
          </ul>
        </section>
      </main>

      <CaseFloatingActions sections={[
        { href: "#problem-title", label: "Problema" }, { href: "#approach-title", label: "Primeira abordagem" },
        { href: "#architecture-title", label: "Solução" }, { href: "#dashboard-title", label: "Painel" },
        { href: "#history-title", label: "Histórico" }, { href: "#result-title", label: "Resultado" },
      ]} />
      <footer className={styles.footer}>
        <span>© {new Date().getFullYear()} Cauã · bycauãzin</span>
        <Link href="/projetos">Ver todos os projetos</Link>
      </footer>
    </div>
  );
}

function Flow({ label, items, accent = false }) {
  return <div className={styles.pipelineBlock}><p>{label}</p><Pipeline steps={items} muted={!accent} /></div>;
}
