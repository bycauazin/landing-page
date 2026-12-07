"use client";

import Link from "next/link";
import { L, useT } from "../../i18n/use-lang";
import CaseGallery from "./case-gallery";
import CaseHeader from "./case-header";
import { Icon, SectionIcon } from "./case-icons";
import { LeadQuote, Pipeline, ReadingGuide } from "./case-shared";
import CaseFloatingActions from "./case-floating-actions";
import styles from "./planner-power-bi-case.module.css";

// Demonstração com dados fictícios, publicada em public/demos/ (abre direto na visão Conformidade; só em português).
const demoUrl = "/demos/gestao-de-tarefas.html#conformidade";

const oldProcess = [{ icon: "list", label: L("Tarefas do dia", "The day's tasks") }, { icon: "user", label: L("Anotadas à mão", "Typed in by hand") }, { icon: "file", label: L("Planilhas Excel", "Excel spreadsheets") }, { icon: "alert", label: L("Visão atrasada", "Outdated picture") }];

// A história do projeto, na ordem em que aconteceu.
const evolution = [{ icon: "file", label: L("Planilhas à mão", "Hand-filled spreadsheets") }, { icon: "flow", label: "Power Automate" }, { icon: "chart", label: "Power BI" }, { icon: "screen", label: L("Painel web", "Web dashboard") }, { icon: "history", label: L("Coleta com histórico", "Collection with history") }];

const solutionFlow = [{ icon: "list", label: "Planner", note: L("Onde as tarefas vivem", "Where the tasks live") }, { icon: "plug", label: "Microsoft Graph", note: L("Lê planos e tarefas", "Reads plans and tasks") }, { icon: "flow", label: "Power Automate", note: L("Roda todo dia", "Runs every day") }, { icon: "folder", label: "SharePoint", note: L("Guarda os JSON", "Stores the JSON") }, { icon: "chart", label: "Power BI", note: L("Mostra os indicadores", "Shows the KPIs") }];

// Sete passos: o último (o painel recebendo os dados) ocupa a linha toda, em destaque.
const automationSequence = [
  ["clock", L("Todo dia, pela manhã", "Every morning"), L("O fluxo começa sozinho e acessa o ambiente Microsoft.", "The flow kicks off on its own and connects to the Microsoft environment.")],
  ["users", L("Grupos e planos", "Groups and plans"), L("Busca os planos ligados às tarefas da operação.", "Fetches the plans tied to the operation's tasks.")],
  ["list", L("Buckets e tarefas", "Buckets and tasks"), L("Coleta as tarefas e o contexto de cada uma.", "Collects the tasks and the context of each one.")],
  ["user", L("Responsáveis", "Assignees"), L("Liga cada tarefa às pessoas responsáveis.", "Links each task to the people responsible for it.")],
  ["layers", L("Organização", "Organizing"), L("Status, prazo, atraso e plano no mesmo formato.", "Status, due date, delay and plan in the same format.")],
  ["folder", L("JSON no SharePoint", "JSON on SharePoint"), L("Os arquivos ficam numa pasta, prontos para o painel.", "The files sit in a folder, ready for the dashboard.")],
  ["chart", L("O dashboard atualizado", "The dashboard, up to date"), L("O Power BI lê essa base e os indicadores se atualizam sem ninguém anotar nada.", "Power BI reads that data and the KPIs update without anyone typing anything in.")],
];

// Telas da demonstração do painel (dados fictícios gerados no navegador; as telas são em português).
const dashboardScreens = [
  { src: "/project-images/planner/conformidade-graficos.jpg?v=2", label: L("Conformidade", "Compliance"), icon: "chart", caption: L("Tarefas sem prazo, sem responsável e em atraso, por plano e por pessoa.", "Tasks with no due date, no assignee or running late, by plan and by person.") },
  { src: "/project-images/planner/conformidade-lista.jpg?v=2", label: L("Listagens", "Lists"), icon: "list", caption: L("A lista de cada problema, com filtros e busca pelo nome da tarefa.", "A list for each issue, with filters and search by task name.") },
  { src: "/project-images/planner/acompanhamento-individual.jpg?v=2", label: L("Individual", "Individual"), icon: "user", caption: L("O andamento de cada pessoa: não iniciadas, em andamento, concluídas e atrasos.", "Each person's progress: not started, in progress, done and late.") },
];

// Por dentro do painel web.
const panelDetails = [
  ["filter", L("Filtros em cascata", "Cascading filters"), L("Como os segmentadores do Power BI: cada lista mostra só o que combina com os outros filtros. Clicar numa barra filtra o painel inteiro.", "Like Power BI slicers: each list only shows what matches the other filters. Clicking a bar filters the whole dashboard.")],
  ["layers", L("Cada parte por conta própria", "Each part on its own"), L("Filtros, indicadores e tabela carregam separados. Se uma parte falha, ela avisa e oferece tentar de novo; as outras continuam na tela.", "Filters, KPIs and the table load separately. If one part fails, it says so and offers a retry; the others stay on screen.")],
  ["refresh", L("Cliques rápidos sem bagunça", "Fast clicks, no mess"), L("Cada requisição pode ser cancelada, e respostas atrasadas de filtros antigos são descartadas. O painel não mistura dados.", "Every request can be canceled, and late responses from old filters are thrown away. The dashboard never mixes data.")],
  ["shield", L("Texto da tarefa não vira código", "Task text never becomes code"), L("A tela é montada sem innerHTML. O que vem das tarefas é tratado sempre como texto.", "The screen is built without innerHTML. Anything that comes from the tasks is always treated as text.")],
  ["eye", L("Dá para usar no teclado", "Works with a keyboard"), L("Abas navegáveis pelas setas, status anunciados para leitores de tela e o gráfico mensal com os valores também em lista.", "Tabs you can move through with the arrow keys, statuses announced to screen readers and the monthly chart's values also available as a list.")],
  ["check", L("Testes automatizados", "Automated tests"), L("O front-end do painel tem uma bateria de testes em Jest: filtros, paginação, falhas por região, acessibilidade e a conversa com o Moodle.", "The dashboard front end has a Jest test suite: filters, pagination, per-section failures, accessibility and the handshake with Moodle.")],
];

// A coleta nova, em Node.js, guarda o histórico de cada tarefa.
const historyFeatures = [
  ["calendar", L("Prazos replanejados", "Rescheduled deadlines"), L("Mostra as tarefas cujo prazo foi mudado depois de definido.", "Shows the tasks whose due date was changed after it was set.")],
  ["clock", L("Paradas há mais de 30 dias", "Stalled for over 30 days"), L("Encontra as tarefas em aberto que não andam há mais de um mês.", "Finds open tasks that haven't moved in over a month.")],
  ["history", L("Linha do tempo de cada tarefa", "Each task's timeline"), L("As mudanças de cada tarefa, em ordem, para entender como ela chegou aonde está.", "Every change to a task, in order, so you can see how it got where it is.")],
];

const capabilityTags = ["Microsoft Planner", "Microsoft Graph", "Power Automate", "SharePoint", "Power BI", "HTML/CSS/JavaScript", "Node.js", "Moodle (iframe)"];

// eyebrow é um par L(pt, en): o ícone sai sempre do texto em português, para não mudar com o idioma.
function SectionHeading({ eyebrow, title, id }) {
  const t = useT();
  return (
    <div className={styles.sectionHeading}>
      <span className={styles.sectionNumber}><SectionIcon label={eyebrow.pt} /></span>
      <div className={styles.sectionTitle}>
        <p>{t(eyebrow)}</p>
        <h2 id={id}>{title}</h2>
      </div>
    </div>
  );
}

// Lista de passos com ícone, título e texto (cada item: [ícone, L(título), L(texto)]).
function StepList({ items, label, ordered = true }) {
  const t = useT();
  const List = ordered ? "ol" : "ul";
  return (
    <List className={styles.operationGrid} aria-label={label}>
      {items.map(([icon, title, description]) => (
        <li key={title.pt}>
          <span><Icon name={icon} /></span>
          <div>
            <h3>{t(title)}</h3>
            <p>{t(description)}</p>
          </div>
        </li>
      ))}
    </List>
  );
}

const caseNav = [
  [L("Problema", "Problem"), "problem-title"],
  [L("Primeira abordagem", "First approach"), "approach-title"],
  [L("Solução", "Solution"), "architecture-title"],
  [L("Painel", "Dashboard"), "dashboard-title"],
  [L("Histórico", "History"), "history-title"],
  [L("Resultado", "Result"), "result-title"],
];

export default function PlannerPowerBICase() {
  const t = useT();
  const localize = (steps) => steps.map((step) => ({ ...step, label: t(step.label), note: t(step.note) }));
  return (
    <div className={styles.page} id="top">
      <CaseHeader styles={styles} />

      <main>
        <section className={styles.hero} aria-labelledby="case-title">
          <div className={styles.heroMeta}>
            <p>{t("Automação · Dados · Dashboard", "Automation · Data · Dashboard")}</p>
            <span>{t("Estudo de caso", "Case study")}</span>
          </div>

          <div className={styles.heroGrid}>
            <div>
              <h1 id="case-title">{t("Automação de tarefas", "Task automation")}<span className={styles.titleTagline}><span className={styles.titleColon}>: </span>{t("das planilhas ao painel de gestão", "from spreadsheets to a management dashboard")}</span></h1>
              <p className={styles.heroSummary}>
                {t("Começou com planilhas Excel preenchidas à mão todo dia. Virou uma coleta automática, um dashboard no Power BI, um painel web dentro do Moodle e, por fim, uma coleta em Node.js que lembra a história de cada tarefa.", "It started with Excel spreadsheets filled in by hand every day. It grew into automatic data collection, a Power BI dashboard, a web dashboard inside Moodle and, finally, a Node.js collector that remembers the history of every task.")}
              </p>
              <a className={styles.liveLink} href={demoUrl} target="_blank" rel="noreferrer">{t("Abrir o painel de demonstração", "Open the demo dashboard (in Portuguese)")} <span aria-hidden="true">↗</span></a>
            </div>

            <aside className={styles.heroAside}>
              <Pipeline vertical label={t("Como o projeto evoluiu", "How the project evolved")} steps={localize(evolution)} />
            </aside>
          </div>

          <div className={styles.tags} aria-label={t("Tecnologias do projeto", "Project technologies")}>
            {capabilityTags.map((tag) => (
              <span key={tag}><b aria-hidden="true">◆</b>{tag}</span>
            ))}
          </div>
        </section>

        <ReadingGuide
          className={styles.section}
          highlight={{ icon: "refresh", value: t("Zero", "Zero"), text: t("planilhas atualizadas à mão: o painel recebe os dados sozinho", "spreadsheets updated by hand: the dashboard gets its data on its own"), href: "#result-title" }}
          minutes={4}
          plain={t(
            ["As tarefas das equipes eram anotadas à mão em planilhas Excel, todo dia. Dava trabalho, e saber o que estava atrasado dependia de alguém ter preenchido tudo certinho.", "Automatizei a coleta, montei o dashboard no Power BI e depois refiz o painel como uma página web, dentro do Moodle. A versão mais nova da coleta, em Node.js, guarda o histórico: mostra prazos replanejados e tarefas paradas há mais de 30 dias."],
            ["The teams' tasks were typed into Excel spreadsheets by hand, every day. It was a chore, and knowing what was running late depended on someone filling everything in just right.", "I automated the data collection, built the dashboard in Power BI and later rebuilt it as a web page inside Moodle. The newest version of the collector, in Node.js, keeps the history: it shows rescheduled deadlines and tasks stalled for over 30 days."],
          )}
          plainLink={{ label: t("Ver o painel", "See the dashboard"), href: "#dashboard-title" }}
          technical={t(
            ["Power Automate + Microsoft Graph lendo planos, buckets e tarefas", "JSON numa biblioteca do SharePoint como camada intermediária", "Painel em HTML, CSS e JavaScript puro, embutido no Moodle por iframe", "API em Node.js/Express com filtros em cascata, paginação e busca no servidor", "Coleta nova em Node.js com histórico de cada tarefa"],
            ["Power Automate + Microsoft Graph reading plans, buckets and tasks", "JSON in a SharePoint library as the middle layer", "Dashboard in plain HTML, CSS and JavaScript, embedded in Moodle with an iframe", "Node.js/Express API with cascading filters, pagination and server-side search", "New Node.js collector with each task's history"],
          )}
          technicalLink={{ label: t("Ir para a solução", "Jump to the solution"), href: "#architecture-title" }}
        />

        <LeadQuote text={t("Da planilha anotada à mão a um painel que lembra a história de cada tarefa, um passo de cada vez.", "From a hand-filled spreadsheet to a dashboard that remembers every task's history, one step at a time.")} />

        <nav className={styles.caseNav} aria-label={t("Etapas do estudo de caso", "Case study steps")}>
          {caseNav.map(([label, target]) => (
            <a href={`#${target}`} key={target}><span><Icon label={label.pt} /></span><strong>{t(label)}</strong><b aria-hidden="true"><Icon name="down" /></b></a>
          ))}
        </nav>

        <section className={styles.section} aria-labelledby="problem-title">
          <SectionHeading eyebrow={L("O problema", "The problem")} title={t("Planilhas preenchidas à mão, todo dia", "Spreadsheets filled in by hand, every day")} id="problem-title" />
          <div className={styles.mainCopy}>{t(
            <>
              <p>No começo, o acompanhamento das tarefas era anotado à mão em planilhas Excel, todos os dias: o que cada um tinha, o prazo, o que andou.</p>
              <p>Resultado: trabalho repetido todo dia e uma visão que podia não bater com a realidade. Se alguém esquecia de preencher, a tarefa atrasada simplesmente não aparecia.</p>
            </>,
            <>
              <p>At first, task tracking was typed into Excel spreadsheets by hand, every day: what each person had on their plate, the due date, what had moved.</p>
              <p>The upshot: the same work repeated daily and a picture that might not match reality. If someone forgot to fill it in, the late task simply didn&apos;t show up.</p>
            </>,
          )}</div>
          <Flow label={t("Como era", "How it was")} items={localize(oldProcess)} />
        </section>

        <section className={styles.section} aria-labelledby="approach-title">
          <SectionHeading eyebrow={L("Primeira abordagem", "First approach")} title={t("Quando a primeira solução não funciona em produção", "When the first solution doesn't hold up in production")} id="approach-title" />
          <div className={`${styles.solutionIntro} ${styles.approach}`}>
            <p>{t("A primeira ideia foi o Power BI consultar os dados direto. Funcionou no desenvolvimento, mas não conseguia se atualizar sozinho no Power BI Online, que era justamente o que se precisava.", "The first idea was to have Power BI query the data directly. It worked in development, but it couldn't refresh itself in Power BI Online, which was exactly what was needed.")}</p>
            <div className={styles.noteBox}>
              <strong>{t("A lição", "The lesson")}</strong>
              <p>{t("Uma integração não termina quando a consulta funciona: ela precisa continuar rodando em produção sem ninguém mexer.", "An integration isn't done when the query works: it has to keep running in production without anyone babysitting it.")}</p>
            </div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="architecture-title">
          <SectionHeading eyebrow={L("A solução", "The solution")} title={t("Uma coleta que roda sozinha todo dia", "A collector that runs on its own every day")} id="architecture-title" />
          <div className={styles.solutionIntro}>
            <p>{t("Com as tarefas no Microsoft Planner, o Power Automate passou a usar o Microsoft Graph para ler planos e tarefas e guardar o resultado em arquivos JSON no SharePoint. O dashboard no Power BI lê esses arquivos, e coleta e visualização ficam separadas.", "With the tasks in Microsoft Planner, Power Automate started using Microsoft Graph to read plans and tasks and save the result as JSON files on SharePoint. The Power BI dashboard reads those files, keeping collection and visualization separate.")}</p>
          </div>
          <Flow label={t("Como ficou", "How it ended up")} items={localize(solutionFlow)} accent />
          <StepList items={automationSequence} label={t("Etapas do processo automatizado", "Steps of the automated process")} />
        </section>

        <section className={styles.section} aria-labelledby="dashboard-title">
          <SectionHeading eyebrow={L("O painel", "The dashboard")} title={t("Do Power BI para uma página web", "From Power BI to a web page")} id="dashboard-title" />
          <div className={styles.mainCopy}>{t(
            <>
              <p>Depois do dashboard em Power BI, migrei a visualização para uma página em HTML, CSS e JavaScript puro, sem framework e sem bibliotecas, que entra no Moodle por iframe e avisa a altura certa para a página não ficar cortada.</p>
              <p>São duas visões. Em <strong>Conformidade</strong>, o que precisa de atenção: tarefas sem prazo, sem responsável e em atraso. Em <strong>Individual</strong>, o andamento de cada pessoa. Uma API em Node.js/Express entrega os filtros, os indicadores e a tabela, com paginação, ordenação e busca feitas no servidor.</p>
            </>,
            <>
              <p>After the Power BI dashboard, I moved the visualization to a page in plain HTML, CSS and JavaScript, with no framework and no libraries, which loads inside Moodle through an iframe and reports its height so the page never gets cut off.</p>
              <p>There are two views. <strong>Compliance</strong> shows what needs attention: tasks with no due date, no assignee or running late. <strong>Individual</strong> shows each person&apos;s progress. A Node.js/Express API serves the filters, the KPIs and the table, with pagination, sorting and search done on the server.</p>
            </>,
          )}</div>
          <StepList items={panelDetails} label={t("Como o painel funciona por dentro", "How the dashboard works under the hood")} ordered={false} />
          <div className={styles.galleryBlock}>
            <CaseGallery screens={dashboardScreens.map((screen) => ({ ...screen, label: t(screen.label), caption: t(screen.caption) }))} host={t("Gestão de Tarefas", "Task Management")} />
            <p className={styles.galleryNote}>{t("Telas da versão de demonstração, com dados fictícios gerados no navegador.", "Screens from the demo version (in Portuguese), with sample data generated in the browser.")}</p>
            <p className={styles.demoCta}><a className={styles.liveLink} href={demoUrl} target="_blank" rel="noreferrer">{t("Abrir o painel de demonstração", "Open the demo dashboard (in Portuguese)")} <span aria-hidden="true">↗</span></a></p>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="history-title">
          <SectionHeading eyebrow={L("Histórico", "History")} title={t("Agora o painel lembra o passado", "Now the dashboard remembers the past")} id="history-title" />
          <div className={styles.mainCopy}>
            <p>{t("A exportação diária mostra como as tarefas estão hoje, mas não conta como chegaram lá. A nova versão da coleta, em Node.js, guarda o histórico de cada tarefa e responde perguntas que antes ficavam sem resposta.", "The daily export shows where the tasks stand today, but not how they got there. The new Node.js version of the collector keeps each task's history and answers questions that used to go unanswered.")}</p>
          </div>
          <StepList items={historyFeatures} label={t("O que o histórico mostra", "What the history shows")} />
        </section>

        <section className={styles.section} aria-labelledby="result-title">
          <SectionHeading eyebrow={L("Resultado", "Result")} title={t("Dados que chegam sozinhos, num painel que dá para usar", "Data that shows up on its own, in a dashboard people can actually use")} id="result-title" />
          <div className={styles.resultPanel}>
            <div>
              <p className={styles.kicker}>{t("O que mudou", "What changed")}</p>
              <h3>{t("De planilha anotada à mão para um painel com histórico", "From a hand-filled spreadsheet to a dashboard with history")}</h3>
              <p>{t("Ninguém mais anota tarefa em planilha. O painel mostra o que está no Planner, os gestores enxergam atrasos e pendências sem sair do Moodle, e o histórico mostra o que foi replanejado ou ficou parado.", "Nobody types tasks into a spreadsheet anymore. The dashboard shows what's in Planner, managers spot delays and loose ends without leaving Moodle, and the history shows what was rescheduled or got stuck.")}</p>
            </div>
            <ul>
              {t(["Fim das planilhas preenchidas à mão", "Dados atualizados todo dia, sozinhos", "Painel web dentro do Moodle", "Histórico de prazos e tarefas paradas"], ["No more hand-filled spreadsheets", "Data updated every day, automatically", "Web dashboard inside Moodle", "History of deadlines and stalled tasks"]).map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          <ul className={styles.roleLine}>
            <li><Icon name="user" /><span><strong>{t("Minha parte:", "My part:")}</strong> {t("a arquitetura, a automação, o painel web e a coleta com histórico.", "the architecture, the automation, the web dashboard and the collector with history.")}</span></li>
          </ul>
        </section>
      </main>

      <CaseFloatingActions sections={[
        { href: "#problem-title", label: t("Problema", "Problem") }, { href: "#approach-title", label: t("Primeira abordagem", "First approach") },
        { href: "#architecture-title", label: t("Solução", "Solution") }, { href: "#dashboard-title", label: t("Painel", "Dashboard") },
        { href: "#history-title", label: t("Histórico", "History") }, { href: "#result-title", label: t("Resultado", "Result") },
      ]} />
      <footer className={styles.footer}>
        <span>© {new Date().getFullYear()} Cauã · bycauãzin</span>
        <Link href="/projetos">{t("Ver todos os projetos", "See all projects")}</Link>
      </footer>
    </div>
  );
}

function Flow({ label, items, accent = false }) {
  return <div className={styles.pipelineBlock}><p>{label}</p><Pipeline steps={items} muted={!accent} /></div>;
}
