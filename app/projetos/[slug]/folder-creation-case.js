"use client";

import Image from "next/image";
import Link from "next/link";
import { L, useT } from "../../i18n/use-lang";
import CaseHeader from "./case-header";
import { Icon, SectionIcon } from "./case-icons";
import CaseFloatingActions from "./case-floating-actions";
import { BeforeAfter, FlowDiagram, LeadQuote, ReadingGuide, Pipeline } from "./case-shared";
import styles from "./course-access-case.module.css";

const manualFlow = [
  { icon: "search", label: L("Consultar dados", "Look up the data") },
  { icon: "list", label: L("Identificar cursos", "Identify the courses") },
  { icon: "folder", label: L("Criar pasta", "Create the folder") },
  { icon: "data", label: L("Localizar a base", "Find the base files") },
  { icon: "copy", label: L("Copiar módulos", "Copy the modules") },
  { icon: "check", label: L("Conferir estrutura", "Double-check the structure") },
];
const automatedFlow = [
  { icon: "file", label: L("Informar os dados", "Enter the details") },
  { icon: "check", label: L("Validar", "Validate") },
  { icon: "plus", label: L("Clicar em Criar", "Click Create") },
  { icon: "folder", label: L("Estrutura pronta", "Structure ready") },
];
const operationSteps = [
  ["file", L("Recebe os dados", "Takes the details"), L("Nome, matrícula, curso e configuração.", "Name, student ID, course and setup.")],
  ["check", L("Valida a entrada", "Validates the input"), L("Campos obrigatórios e matrícula são verificados.", "Required fields and the student ID are checked.")],
  ["shield", L("Protege a estrutura", "Protects the structure"), L("O sistema verifica se a pasta já existe.", "The system checks whether the folder already exists.")],
  ["list", L("Identifica os módulos", "Identifies the modules"), L("Pacote padrão ou seleção personalizada.", "Standard package or a custom selection.")],
  ["copy", L("Cria e copia", "Creates and copies"), L("A pasta recebe os arquivos-base necessários.", "The folder gets the base files it needs.")],
  ["rocket", L("Entrega o ambiente", "Hands over the setup"), L("A estrutura fica pronta para o novo aluno.", "The structure is ready for the new student.")],
];


function SectionHeading({ eyebrow, title, id }) {
  return <div className={styles.sectionHeading}><span className={styles.sectionNumber}><SectionIcon label={eyebrow} /></span><div className={styles.sectionTitle}><p>{eyebrow}</p><h2 id={id}>{title}</h2></div></div>;
}

function Flow({ label, items, accent = false }) {
  const t = useT();
  return <div className={styles.pipelineBlock}><p>{label}</p><Pipeline steps={items.map((item) => ({ ...item, label: t(item.label) }))} muted={!accent} /></div>;
}

export default function FolderCreationCase() {
  const t = useT();
  const basics = t("Informática", "Computer Basics");
  return (
    <div className={styles.page} id="top">
      <CaseHeader styles={styles} />

      <main>
        <section className={styles.hero} aria-labelledby="case-title">
          <div className={styles.heroMeta}><p>{t("Automação · Aplicação desktop", "Automation · Desktop app")}</p><span>{t("Estudo de caso", "Case study")}</span></div>
          <div className={styles.heroGrid}>
            <div><h1 id="case-title">{t("Criação automática de pastas dos alunos", "Automatic student folder creation")}</h1><p className={styles.heroSummary}>{t("Aplicação desktop em Python criada para automatizar a preparação dos arquivos e módulos utilizados por novos alunos.", "A Python desktop app built to automate preparing the files and modules used by new students.")}</p></div>
            <aside className={styles.heroAside}>
              <div className={`${styles.heroPhoto} ${styles.folderHeroVisual}`} aria-label={t("Representação conceitual da criação automática da estrutura do aluno", "Concept illustration of the student's structure being created automatically")}>
                <div><span>{t("Aluno_10245", "Student_10245")}</span><small>{t("estrutura criada", "structure created")}</small></div><p>├─ Windows</p><p>├─ Word</p><p>└─ Excel</p>
              </div>
              <span>{t("Contexto do projeto", "Project background")}</span><p>{t("Criei a ferramenta em uma escola de cursos para automatizar a preparação dos arquivos dos alunos antes das aulas.", "I built this tool at a training school to automate getting students' files ready before class.")}</p><small>{t("Imagem conceitual — não é um registro histórico.", "Concept image — not a record from the time.")}</small>
            </aside>
          </div>
          <div className={styles.tags} aria-label={t("Tecnologias e características do projeto", "Project technologies and traits")}>{[["Py", "Python"], ["Tk", "Tkinter"], ["Au", t("Automação", "Automation")], ["PC", "Desktop"]].map(([mark, label]) => <span key={mark}><b aria-hidden="true">{mark}</b>{label}</span>)}</div>
        </section>

        <ReadingGuide
          className={styles.section}
          highlight={{ icon: "folder", value: t("1 clique", "1 click"), text: t("e a pasta do aluno novo sai pronta, com os arquivos certos dentro", "and the new student's folder is ready, with the right files inside"), href: "#folder-result" }}
          minutes={4}
          plain={t(
            ["Quando um aluno novo chegava à escola, o professor parava o que estava fazendo para criar a pasta dele e copiar, um por um, os arquivos de cada curso contratado. Com dois ou três alunos começando juntos, virava fila.", "Fiz um programa em que o professor preenche nome, matrícula e curso e clica em um botão: a pasta sai pronta, já com os arquivos certos dentro."],
            ["When a new student showed up at the school, the teacher had to drop everything to create their folder and copy, one by one, the files for every course they'd signed up for. With two or three students starting at once, it turned into a queue.", "I made a program where the teacher fills in the name, student ID and course and clicks a button: the folder comes out ready, with the right files already inside."],
          )}
          plainLink={{ label: t("Ver como ficou a tela", "See what the screen looked like"), href: "#folder-interface" }}
          technical={t(
            ["Python + Tkinter, formulário com validações (campos obrigatórios, matrícula, pasta que já existe)", "Pacotes padrão reaproveitam uma estrutura-base; cursos personalizados copiam só os módulos marcados", "Nunca sobrescreve uma pasta existente", "Trabalha junto com o Atalho de acesso: a pasta criada aqui é a que o aluno abre lá"],
            ["Python + Tkinter, a form with validations (required fields, student ID, folder that already exists)", "Standard packages reuse a base structure; custom courses copy only the checked modules", "Never overwrites an existing folder", "Works hand in hand with the Course access shortcut: the folder created here is the one the student opens there"],
          )}
          technicalLink={{ label: t("Ir para os cursos personalizados", "Jump to custom courses"), href: "#folder-custom" }}
        />

        <LeadQuote text={t("Em vez de preparar cada pasta manualmente, a estrutura do aluno passou a ser gerada automaticamente, com menos retrabalho e mais consistência.", "Instead of setting up every folder by hand, the student's structure started being generated automatically, with less rework and more consistency.")} />

        <BeforeAfter
          before={t(["Consulta dados", "Identifica curso", "Cria pasta manual", "Copia módulos", "Confere estrutura"], ["Looks up the data", "Identifies the course", "Creates the folder by hand", "Copies the modules", "Double-checks the structure"])}
          after={t(["Informar dados", "Validar entrada", "Estrutura criada", "Módulos copiados", "Ambiente pronto"], ["Enter the details", "Validate the input", "Structure created", "Modules copied", "Setup ready"])}
        />

        <FlowDiagram steps={[
          { icon: "file", label: t("Dados", "Details"), text: t("O professor informa nome, matrícula e curso.", "The teacher enters the name, student ID and course.") },
          { icon: "check", label: t("Validação", "Validation"), text: t("A aplicação verifica campos e conflitos.", "The app checks the fields and any conflicts.") },
          { icon: "folder", label: t("Criação", "Creation"), text: t("A pasta e a estrutura base são geradas.", "The folder and the base structure are generated.") },
        ]} />

        <nav className={styles.caseNav} aria-label={t("Etapas do estudo de caso", "Case study steps")}>
          {[["01", t("Problema", "Problem"), "folder-problem", "problem"], ["02", t("Solução", "Solution"), "folder-solution", "solution"], ["03", t("Personalização", "Customization"), "folder-custom", "sliders"], ["04", "Interface", "folder-interface", "screen"], ["05", t("Resultado", "Result"), "folder-result", "result"]].map(([number, label, target, icon]) => <a href={`#${target}`} key={number}><span><Icon name={icon} label={label} /></span><strong>{label}</strong><b aria-hidden="true"><Icon name="down" /></b></a>)}
        </nav>

        <section className={styles.section} aria-labelledby="folder-problem">
          <SectionHeading eyebrow={t("O problema", "The problem")} title={t("Dez passos manuais antes da primeira aula", "Ten manual steps before the first class")} id="folder-problem" />
          <div className={styles.problemGrid}>
            <div className={styles.mainCopy}>{t(
              <><p>Cada aluno seguia um progresso individual, marcava seus horários no laboratório e podia começar em qualquer momento do expediente.</p><p>Um mesmo aluno podia ter mais de um curso. Com dois ou três inícios simultâneos, essa preparação se tornava um gargalo enquanto a equipe também atendia os demais alunos.</p></>,
              <><p>Each student moved at their own pace, booked their own lab hours and could start at any time during the day.</p><p>A single student could have more than one course. With two or three people starting at the same time, this setup became a bottleneck while the staff was also helping everyone else.</p></>,
            )}</div>
            <div className={styles.fact}><strong>5–10 min</strong><span>{t("de espera observada em determinados momentos antes da automação", "of waiting seen at certain times before the automation")}</span><small>{t("Estimativa operacional, sem medição formal.", "An on-the-ground estimate, not a formal measurement.")}</small></div>
          </div>
          <Flow label={t("Processo anterior", "Old process")} items={manualFlow} />
        </section>

        <section className={styles.section} aria-labelledby="folder-solution">
          <SectionHeading eyebrow={t("A solução", "The solution")} title={t("Dados preenchidos, estrutura criada", "Details in, structure out")} id="folder-solution" />
          <div className={styles.solutionIntro}><p>{t("Desenvolvi sozinho uma aplicação em Python e Tkinter para conduzir todo o processo. O professor informava os dados uma vez e o programa criava a pasta e copiava os conteúdos corretos.", "I built a Python and Tkinter app on my own to run the whole process. The teacher entered the details once, and the program created the folder and copied the right content.")}</p><div className={styles.pythonBadge}><Image src="/technology-icons/python.svg" width={52} height={52} alt="Python" /><strong>{t(<>Não eram pastas vazias.<br />Os arquivos dos cursos também eram copiados.</>, <>These weren&apos;t empty folders.<br />The course files were copied in too.</>)}</strong></div></div>
          <Flow label={t("Novo processo", "New process")} items={automatedFlow} accent />
          <ol className={styles.operationGrid} aria-label={t("Funcionamento técnico da aplicação", "How the app works under the hood")}>{operationSteps.map(([icon, title, description]) => <li key={icon}><span><Icon name={icon} /></span><div><h3>{t(title)}</h3><p>{t(description)}</p></div></li>)}</ol>
          <div className={styles.validationStrip}><span>{t("Validações", "Validations")}</span><ul>{t(["Nome obrigatório", "Matrícula válida", "Configuração preenchida", "Pasta ainda não existente"], ["Name is required", "Valid student ID", "Setup filled in", "Folder doesn't exist yet"]).map((rule) => <li key={rule}>{rule}</li>)}</ul></div>
        </section>

        <section className={styles.section} aria-labelledby="folder-custom">
          <SectionHeading eyebrow={t("Desafio técnico", "Technical challenge")} title={t("Pacotes padrão e cursos personalizados", "Standard packages and custom courses")} id="folder-custom" />
          <div className={styles.mainCopyWide}><p>{t("Pacotes conhecidos podiam reutilizar uma estrutura-base. O maior desafio foi permitir combinações personalizadas: o professor selecionava cada módulo e a aplicação copiava somente os conteúdos escolhidos.", "Known packages could reuse a base structure. The biggest challenge was supporting custom combinations: the teacher picked each module and the app copied only the chosen content.")}</p></div>
          <div className={styles.courseModes}>
            <article><span>{t("Pacote padrão", "Standard package")}</span><h3>{basics}</h3><div className={styles.folderTree}><strong>João Silva - 10245</strong><p>└─ {basics}</p><p>　├─ Windows</p><p>　├─ Internet</p><p>　├─ Word</p><p>　└─ Excel</p></div></article>
            <article><span>{t("Configuração personalizada", "Custom setup")}</span><h3>{t("Módulos selecionados", "Selected modules")}</h3><div className={styles.moduleTags}><b>✓ Windows</b><b>✓ Word</b><b>✓ Excel</b><b className={styles.offModule}>Internet</b></div><p>{t("A estrutura final respeitava exatamente a configuração consultada no sistema.", "The final structure matched the setup in the system exactly.")}</p></article>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="folder-interface">
          <SectionHeading eyebrow="Interface" title={t("Uma ferramenta simples para os professores", "A simple tool for teachers")} id="folder-interface" />
          <div className={styles.interfaceLayout}>
            <div className={styles.desktopScene}>
              <div className={styles.desktopWindow} aria-label={t("Recriação demonstrativa da interface de criação de arquivos", "Demo recreation of the file creation interface")}>
                <div className={styles.titleBar}><span className={styles.appIcon}>A</span><span>{t("Criação de arquivos dos alunos", "Student file creation")}</span><div aria-hidden="true"><i>—</i><i>□</i><i>×</i></div></div>
                <div className={`${styles.windowBody} ${styles.creationForm}`}><label htmlFor="demo-student-name">{t("Nome do aluno", "Student name")}</label><input id="demo-student-name" value="João Silva" readOnly /><label htmlFor="demo-student-enrollment">{t("Matrícula", "Student ID")}</label><input id="demo-student-enrollment" value="10245" inputMode="numeric" readOnly /><label>{t("Curso", "Course")}</label><div className={styles.fakeSelect}>{basics} <span>⌄</span></div><button type="button">{t("Criar arquivos", "Create files")}</button></div>
              </div>
            </div>
            <div className={styles.interfaceCopy}>
              <div className={styles.customModal}><strong>{t("Curso personalizado", "Custom course")}</strong><span>{t("Módulos", "Modules")}</span>{["Windows", "Internet", "Word", "Excel"].map((module, index) => <p key={module}><i>{index === 1 ? "" : "✓"}</i>{module}</p>)}<button type="button">{t("Criar estrutura", "Create structure")}</button></div>
              <div><span>{t("Demonstração", "Demo")}</span><p>{t("Recriação da interface original para fins de demonstração. Não se trata de um screenshot histórico.", "A recreation of the original interface for demo purposes, not a screenshot from the time.")}</p></div><small>{t("Nome e matrícula inteiramente fictícios.", "Name and student ID are entirely made up.")}</small>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.result}`} aria-labelledby="folder-result">
          <SectionHeading eyebrow={t("Resultado", "Result")} title={t("Menos preparação manual, mais consistência", "Less manual setup, more consistency")} id="folder-result" />
          <div className={styles.resultGrid}>
            <div className={styles.metric}><strong>1 app</strong><p>{t("para validar os dados, criar a pasta e copiar os arquivos necessários.", "to validate the details, create the folder and copy the files needed.")}</p></div>
            <div className={styles.resultCopy}><p>{t("A ferramenta reduziu o trabalho manual, padronizou as estruturas e diminuiu o risco de copiar módulos incorretos. Sem uma medição formal do tempo posterior, o resultado é apresentado como ganho operacional, não como percentual.", "The tool cut manual work, standardized the structures and lowered the risk of copying the wrong modules. Since the time afterwards wasn't formally measured, the result is shown as an operational gain, not a percentage.")}</p><div><span>{t("Aprendizado", "What I learned")}</span><p>{t("O projeto reforçou como pequenas aplicações internas podem eliminar gargalos recorrentes quando traduzem as regras reais da operação.", "This project drove home how small internal apps can wipe out recurring bottlenecks when they capture the real rules of the operation.")}</p></div></div>
          </div>
          <div className={styles.benefitGrid}>{t(["Menos trabalho manual", "Preparação mais rápida", "Estruturas padronizadas", "Menos risco nos módulos"], ["Less manual work", "Faster setup", "Standardized structures", "Less risk with modules"]).map((benefit) => <span key={benefit}>{benefit}</span>)}</div>
          <Link className={styles.connectedCard} href="/projetos/atalho-acesso-cursos"><span>{t("Projetos conectados", "Connected projects")}</span><strong>{t("Estrutura criada", "Structure created")} <Icon name="arrow" /> {t("matrícula localizada", "student ID found")} <Icon name="arrow" /> {t("arquivos acessados", "files opened")}</strong><p>{t("Ver o case “Atalho de acesso aos cursos”", "See the “Course access shortcut” case study")}</p><b aria-hidden="true"><Icon name="arrow" /></b></Link>
        </section>
      </main>
      <CaseFloatingActions sections={[
        { href: "#folder-problem", label: t("Problema", "Problem") }, { href: "#folder-solution", label: t("Solução", "Solution") },
        { href: "#folder-custom", label: t("Cursos personalizados", "Custom courses") }, { href: "#folder-interface", label: "Interface" },
        { href: "#folder-result", label: t("Resultado", "Result") },
      ]} />
      <footer className={styles.footer}><span>© {new Date().getFullYear()} Cauã · bycauãzin</span><Link href="/projetos">{t("Ver todos os projetos", "See all projects")}</Link></footer>
    </div>
  );
}
