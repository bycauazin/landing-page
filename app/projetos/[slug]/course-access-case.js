"use client";

import Image from "next/image";
import Link from "next/link";
import { L, useT } from "../../i18n/use-lang";
import CaseHeader from "./case-header";
import { Icon, SectionIcon } from "./case-icons";
import CaseFloatingActions from "./case-floating-actions";
import { BeforeAfter, FlowDiagram, LeadQuote, ReadingGuide, Pipeline } from "./case-shared";
import styles from "./course-access-case.module.css";

const oldFlow = [
  { icon: "folder", label: L("Entrar no diretório", "Open the directory") },
  { icon: "layers", label: L("Navegar por pastas", "Dig through folders") },
  { icon: "search", label: L("Localizar a matrícula", "Find the student ID") },
  { icon: "file", label: L("Abrir os arquivos", "Open the files") },
  { icon: "learning", label: L("Acessar as aulas", "Get to the lessons") },
];
const newFlow = [
  { icon: "screen", label: L("Abrir o aplicativo", "Open the app") },
  { icon: "key", label: L("Digitar a matrícula", "Type the student ID") },
  { icon: "search", label: L("Pesquisar", "Search") },
  { icon: "rocket", label: L("Acessar arquivos e aulas", "Reach files and lessons") },
];
const operationSteps = [
  ["check", L("Valida a matrícula", "Validates the student ID"), L("A entrada aceita apenas números.", "The field only accepts numbers.")],
  ["folder", L("Percorre os diretórios", "Walks the directories"), L("A aplicação busca entre as pastas disponíveis.", "The app searches through the available folders.")],
  ["search", L("Localiza o aluno", "Finds the student"), L("A matrícula identifica a pasta correspondente.", "The student ID points to the matching folder.")],
  ["screen", L("Abre os recursos", "Opens the resources"), L("Pasta e plataforma de aulas ficam acessíveis.", "The folder and the lessons platform open up.")],
];


function SectionHeading({ eyebrow, title, id }) {
  return <div className={styles.sectionHeading}><span className={styles.sectionNumber}><SectionIcon label={eyebrow} /></span><div className={styles.sectionTitle}><p>{eyebrow}</p><h2 id={id}>{title}</h2></div></div>;
}

function Flow({ label, items, accent = false }) {
  const t = useT();
  return <div className={styles.pipelineBlock}><p>{label}</p><Pipeline steps={items.map((item) => ({ ...item, label: t(item.label) }))} muted={!accent} /></div>;
}

export default function CourseAccessCase() {
  const t = useT();
  return (
    <div className={styles.page} id="top">
      <CaseHeader styles={styles} />

      <main>
        <section className={styles.hero} aria-labelledby="case-title">
          <div className={styles.heroMeta}><p>{t("Automação · Aplicação desktop", "Automation · Desktop app")}</p><span>{t("Estudo de caso", "Case study")}</span></div>
          <div className={styles.heroGrid}>
            <div><h1 id="case-title">{t("Atalho de acesso aos cursos", "Course access shortcut")}</h1><p className={styles.heroSummary}>{t("Aplicação em Python que substituiu um processo manual de acesso às aulas e aos arquivos por uma única pesquisa de matrícula.", "A Python app that replaced a manual process for reaching lessons and files with a single student ID search.")}</p></div>
            <aside className={styles.heroAside}>
              <div className={`${styles.heroPhoto} ${styles.accessHeroVisual}`} aria-label={t("Representação conceitual da busca de arquivos pela matrícula", "Concept illustration of finding files by student ID")}>
                <span>{t("Matrícula", "Student ID")}</span><strong>10245</strong><b>{t("Pesquisar", "Search")}</b><div><i />{t("Pasta localizada", "Folder found")}</div>
              </div>
              <span>{t("Contexto do projeto", "Project background")}</span>
              <p>{t("Criei a ferramenta quando era coordenador em uma escola de cursos.", "I built this tool while I was a coordinator at a training school.")}</p>
              <small>{t("Representação demonstrativa com matrícula fictícia.", "Demo illustration with a made-up student ID.")}</small>
            </aside>
          </div>
          <div className={styles.tags} aria-label={t("Tecnologias e características do projeto", "Project technologies and traits")}>
            {[["Py", "Python"], ["Tk", "Tkinter"], ["Au", t("Automação", "Automation")], ["PC", "Desktop"]].map(([mark, label]) => <span key={mark}><b aria-hidden="true">{mark}</b>{label}</span>)}
          </div>
        </section>

        <ReadingGuide
          className={styles.section}
          highlight={{ value: t("1 busca", "1 search"), text: t("abre os arquivos e a plataforma de aulas pela matrícula", "opens the files and the lessons platform from the student ID"), href: "#result-title" }}
          minutes={4}
          plain={t(
            ["Na escola de cursos onde eu trabalhava, os alunos precisavam passar por várias pastas para encontrar seus arquivos e muitas vezes pediam ajuda no início da aula.", "Criei um programa simples: o aluno digita a matrícula, clica em Pesquisar e a pasta dele abre junto com a plataforma de aulas. O acesso direto reduziu os pedidos de ajuda nos horários de pico."],
            ["At the training school where I worked, students had to click through several folders to find their files and often asked for help at the start of class.", "I built a simple program: the student types their ID, clicks Search, and their folder opens along with the lessons platform. Going straight there cut down the requests for help at peak times."],
          )}
          plainLink={{ label: t("Ver como ficou a tela", "See what the screen looked like"), href: "#interface-title" }}
          technical={t(
            ["Python + Tkinter, empacotado como .exe: o aluno não precisa de Python nem de terminal", "Validação da entrada (só números) antes de procurar", "Busca da pasta pela matrícula percorrendo os diretórios com a biblioteca padrão do Python", "Abre a pasta local e a plataforma web de aulas no navegador"],
            ["Python + Tkinter, packaged as an .exe: students don't need Python or a terminal", "Input validation (numbers only) before searching", "Finds the folder by student ID, walking the directories with Python's standard library", "Opens the local folder and the web lessons platform in the browser"],
          )}
          technicalLink={{ label: t("Ir para a solução técnica", "Jump to the technical solution"), href: "#solution-title" }}
        />
        <LeadQuote text={t("O aluno passou a acessar seus arquivos informando apenas sua matrícula, sem navegar por vários diretórios e sem depender da orientação manual da equipe.", "Students started reaching their files with just their ID, without digging through directories or waiting for someone on staff to walk them through it.")} />

        <BeforeAfter
          before={t(["Aluno procura diretório", "Navega entre pastas", "Solicita ajuda", "Acesso atrasa a aula"], ["Student hunts for the directory", "Clicks through folders", "Asks for help", "Class starts late"])}
          after={t(["Informa matrícula", "Sistema localiza a pasta", "Arquivo e aulas abrem", "O aluno entra direto no conteúdo"], ["Types their ID", "The system finds the folder", "Files and lessons open", "The student goes straight to the content"])}
        />

        <FlowDiagram steps={[
          { icon: "user", label: t("Matrícula", "Student ID"), text: t("O aluno informa a sua identificação.", "The student enters their ID.") },
          { icon: "search", label: t("Busca", "Search"), text: t("A aplicação localiza a estrutura correta.", "The app finds the right structure.") },
          { icon: "rocket", label: t("Acesso", "Access"), text: t("A pasta e as aulas ficam disponíveis em poucos segundos.", "The folder and the lessons are ready in a few seconds.") },
        ]} />
        <nav className={styles.caseNav} aria-label={t("Etapas do estudo de caso", "Case study steps")}>
          {[
            ["01", t("Problema", "Problem"), "problem-title", "problem"], ["02", t("Solução", "Solution"), "solution-title", "solution"], ["03", "Interface", "interface-title", "screen"], ["04", t("Desafio", "Challenge"), "challenge-title", "puzzle"], ["05", t("Resultado", "Result"), "result-title", "result"],
          ].map(([number, label, target, icon]) => <a href={`#${target}`} key={number}><span><Icon name={icon} label={label} /></span><strong>{label}</strong><b aria-hidden="true"><Icon name="down" /></b></a>)}
        </nav>

        <section className={styles.section} aria-labelledby="problem-title">
          <SectionHeading eyebrow={t("O problema", "The problem")} title={t("Cinco níveis de pastas para começar uma aula", "Five levels of folders just to start a class")} id="problem-title" />
          <div className={styles.problemGrid}><div className={styles.mainCopy}><p>{t("Nos horários de pico, até 10 alunos podiam chegar juntos e pedir a mesma orientação, interrompendo professores e equipe.", "At peak times, up to 10 students could show up at once asking the same question, interrupting teachers and staff.")}</p></div></div>
          <Flow label={t("Processo anterior", "Old process")} items={oldFlow} />
        </section>

        <section className={styles.section} aria-labelledby="solution-title">
          <SectionHeading eyebrow={t("A solução", "The solution")} title={t("Uma matrícula no lugar de várias etapas", "One student ID instead of several steps")} id="solution-title" />
          <div className={styles.solutionIntro}><p>{t("Desenvolvi uma aplicação desktop em Python e Tkinter. O aluno informava a matrícula; o programa localizava a pasta e abria os recursos.", "I built a desktop app in Python and Tkinter. The student entered their ID; the program found the folder and opened the resources.")}</p><div className={styles.pythonBadge}><Image src="/technology-icons/python.svg" width={52} height={52} alt="Python" /><strong>{t(<>Menos orientação manual.<br />Acesso direto ao que importava.</>, <>Less hand-holding.<br />Straight to what mattered.</>)}</strong></div></div>
          <Flow label={t("Novo processo", "New process")} items={newFlow} accent />
          <ol className={styles.operationGrid} aria-label={t("Funcionamento técnico da aplicação", "How the app works under the hood")}>
            {operationSteps.map(([icon, title, description]) => <li key={icon}><span><Icon name={icon} /></span><div><h3>{t(title)}</h3><p>{t(description)}</p></div></li>)}
          </ol>
          <p className={styles.technicalNote}>{t("A busca utilizava recursos do Python para manipular diretórios e localizar a pasta cujo nome continha a matrícula informada. Todos os exemplos apresentados neste case são fictícios.", "The search used Python's built-in tools for working with directories to find the folder whose name contained the given student ID. All examples in this case study are made up.")}</p>
        </section>

        <section className={styles.section} aria-labelledby="interface-title">
          <SectionHeading eyebrow="Interface" title={t("Só o necessário para chegar à aula", "Just what you need to get to class")} id="interface-title" />
          <div className={styles.interfaceLayout}>
            <div className={styles.desktopScene}>
              <div className={styles.desktopWindow} aria-label={t("Recriação demonstrativa da interface Arquivos Curso", "Demo recreation of the Course Files interface")}>
                <div className={styles.titleBar}><span className={styles.appIcon}>A</span><span>{t("Arquivos Curso", "Course Files")}</span><div aria-hidden="true"><i>—</i><i>□</i><i>×</i></div></div>
                <div className={styles.windowBody}><div className={styles.logoPlaceholder}><span>Logo</span><small>{t("da unidade", "of the school")}</small></div><label htmlFor="demo-enrollment">{t("Matrícula", "Student ID")}</label><input id="demo-enrollment" value="10245" inputMode="numeric" readOnly /><small>{t("Digite apenas números", "Numbers only")}</small><button type="button">{t("Pesquisar", "Search")}</button></div>
              </div>
            </div>
            <div className={styles.interfaceCopy}><p>{t("A janela tinha um campo, uma instrução e um botão. Depois da pesquisa, abria a pasta do aluno e direcionava para a plataforma web de aulas.", "The window had one field, one instruction and one button. After the search, it opened the student's folder and sent them to the web lessons platform.")}</p><div><span>{t("Demonstração", "Demo")}</span><p>{t("Recriação da interface original. Não se trata de um screenshot histórico.", "A recreation of the original interface, not a screenshot from the time.")}</p></div><small>{t("Matrícula fictícia: 10245", "Made-up student ID: 10245")}</small></div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="challenge-title">
          <SectionHeading eyebrow={t("Desafio técnico", "Technical challenge")} title={t("Do script a um programa utilizável", "From a script to a program people could use")} id="challenge-title" />
          <div className={styles.challengeGrid}>
            <div className={styles.exeCard} aria-hidden="true"><span>PY</span><b><Icon name="arrow" /></b><span>EXE</span><p>script.py</p><p>{t("aplicativo.exe", "app.exe")}</p></div>
            <div className={styles.mainCopy}>{t(
              <><p>O código funcionava, mas o usuário final não poderia depender de Python ou de um terminal. Eu ainda não sabia distribuir uma aplicação desktop.</p><p>Pesquisei, aprendi a empacotar o projeto como <code>.exe</code> e entreguei uma experiência semelhante à de um software convencional.</p><blockquote>O script se tornou uma ferramenta pronta para a operação.</blockquote></>,
              <><p>The code worked, but end users couldn&apos;t be expected to deal with Python or a terminal. I didn&apos;t know how to ship a desktop app yet.</p><p>I did my homework, learned to package the project as an <code>.exe</code> and delivered something that felt like regular software.</p><blockquote>The script became a tool ready for day-to-day use.</blockquote></>,
            )}</div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.result}`} aria-labelledby="result-title">
          <SectionHeading eyebrow={t("Resultado", "Result")} title={t("Menos interrupções nos horários de pico", "Fewer interruptions at peak times")} id="result-title" />
          <div className={styles.resultGrid}>
            <div className={styles.metric}><strong>{t("Acesso direto", "Direct access")}</strong><p>{t("Os alunos passaram a encontrar os arquivos do curso pela matrícula.", "Students started finding their course files by their ID.")}</p></div>
            <div className={styles.resultCopy}><p>{t("No dia a dia, os alunos passaram a pedir menos ajuda para encontrar os arquivos. Os professores ganharam tempo para se dedicar ao conteúdo das aulas.", "Day to day, students asked for help finding their files less often. Teachers got time back to focus on the lessons.")}</p><div><span>{t("Aprendizado", "What I learned")}</span><p>{t("Esse projeto mostrou, no início da minha experiência com desenvolvimento, como usar programação para resolver um problema real do próprio ambiente de trabalho.", "Early in my development journey, this project showed me how programming could solve a real problem right where I worked.")}</p></div></div>
          </div>
          <div className={styles.capabilities} aria-label={t("Competências aplicadas no projeto", "Skills used in the project")}>{t(["Python", "Interface desktop", "Automação", "Pesquisa técnica", "Resolução de problemas"], ["Python", "Desktop interface", "Automation", "Technical research", "Problem solving"]).map((skill) => <span key={skill}>{skill}</span>)}</div>
          <Link className={styles.connectedCard} href="/projetos/criador-pastas-alunos"><span>{t("Projetos conectados", "Connected projects")}</span><strong>{t("Estrutura criada", "Structure created")} <Icon name="arrow" /> {t("matrícula localizada", "student ID found")} <Icon name="arrow" /> {t("arquivos acessados", "files opened")}</strong><p>{t("Ver o case “Criação automática de pastas dos alunos”", "See the “Automatic student folder creation” case study")}</p><b aria-hidden="true"><Icon name="arrow" /></b></Link>
        </section>
      </main>

      <CaseFloatingActions sections={[
        { href: "#problem-title", label: t("Problema", "Problem") }, { href: "#solution-title", label: t("Solução", "Solution") },
        { href: "#interface-title", label: "Interface" }, { href: "#challenge-title", label: t("Desafio técnico", "Technical challenge") },
        { href: "#result-title", label: t("Resultado", "Result") },
      ]} />
      <footer className={styles.footer}><span>© {new Date().getFullYear()} Cauã · bycauãzin</span><Link href="/projetos">{t("Ver todos os projetos", "See all projects")}</Link></footer>
    </div>
  );
}
