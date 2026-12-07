"use client";

import Link from "next/link";
import { L, useT } from "../../i18n/use-lang";
import CaseHeader from "./case-header";
import CaseHero from "./case-hero";
import { ExpirationScreen } from "./hero-screens";
import { Icon, SectionIcon } from "./case-icons";
import { ReadingGuide, Pipeline } from "./case-shared";
import CaseFloatingActions from "./case-floating-actions";
import styles from "./access-expiration-case.module.css";

const relationCards = [
  [L("Empresa", "Company"), "StudentCompany", L("Validade do vínculo com uma empresa", "How long the link to a company is valid")],
  ["Tier", "StudentTier", L("Nível de acesso atribuído ao aluno", "Access tier assigned to the student")],
  [L("Turma", "Class"), "StudentClass", L("Participação em uma turma específica", "Membership in a specific class")],
  [L("Módulo", "Module"), "StudentModule", L("Acesso individual a um módulo", "Individual access to a module")],
];

const expirationFlow = [
  ["search", L("Identificar", "Identify"), L("Localizar relações com prazo vencido que ainda estão ativas.", "Find enrollments past their expiration date that are still active.")],
  ["sliders", L("Aplicar regras", "Apply rules"), L("Desativar o vínculo correto e tratar regras específicas, como o nível padrão.", "Deactivate the right enrollment and handle special rules, like the default tier.")],
  ["history", L("Registrar", "Record"), L("Gravar o tipo de relação, o alvo e a ação executada no histórico.", "Write the enrollment type, the target and the action taken to the history.")],
  ["refresh", L("Sincronizar", "Sync"), L("Preparar e aplicar no Moodle as mudanças externas necessárias.", "Prepare and apply the required external changes in Moodle.")],
];

const architecture = [{ icon: "lock", label: L("Endpoint autenticado", "Authenticated endpoint") }, { icon: "check", label: L("Validação", "Validation") }, { icon: "server", label: "Controller" }, { icon: "sliders", label: "ExpirationService" }, { icon: "layers", label: "ExpirationDao" }, { icon: "data", label: "PostgreSQL" }, { icon: "list", label: L("Plano Moodle", "Moodle plan") }, { icon: "learning", label: "Moodle" }];

const detectionCode = [
  "async function findToExpire({ Model }, options = {}) {",
  "    const { transaction } = options;",
  "    const where = {",
  "        expiresAt: { [Op.lte]: Sequelize.fn(\"NOW\") },",
  "        [Op.or]: [{ isActive: true }, { isActive: null }]",
  "    };",
  "",
  "    const rows = await Model.findAll({ where, transaction });",
  "    return { rows };",
  "}",
];

const previewCode = [
  "if (preview) {",
  "    results.push({",
  "        table: tableConfig.table,",
  "        count: toExpire.length,",
  "        preview: true",
  "    });",
  "    continue;",
  "}",
  "",
  "await ExpirationDao.expireByPrimaryKeys(",
  "    { Model, rows: toExpire },",
  "    options",
  ");",
];

const openTierCode = [
  "const existing = await StudentTier.findOne({",
  "    where: { studentId, tierId },",
  "    transaction",
  "});",
  "",
  "if (existing) {",
  "    await existing.update(",
  "        { isActive: true, expiresAt: null },",
  "        { transaction }",
  "    );",
  "    return { row: existing, created: false };",
  "}",
  "",
  "return StudentTier.create(",
  "    { studentId, tierId, isActive: true, expiresAt: null },",
  "    { transaction }",
  ");",
];

const tokenPattern = /(\"(?:[^\"\\]|\\.)*\"|'(?:[^'\\]|\\.)*'|`[^`]*`|\b(?:async|await|const|return|if|true|false|null|new|throw|for|of|continue)\b|\b(?:findAll|findOne|update|create|expireByPrimaryKeys|fn)\b|\b(?:expiresAt|isActive|transaction|studentId|tierId|preview|rows|where|Model|options)\b)/g;

function highlightCode(line) {
  return line.split(tokenPattern).filter(Boolean).map((token, index) => {
    let kind = "plain";
    if (/^[\"'`]/.test(token)) kind = "string";
    else if (/^(async|await|const|return|if|true|false|null|new|throw|for|of|continue)$/.test(token)) kind = "keyword";
    else if (/^(findAll|findOne|update|create|expireByPrimaryKeys|fn)$/.test(token)) kind = "method";
    else if (/^(expiresAt|isActive|transaction|studentId|tierId|preview|rows|where|Model|options)$/.test(token)) kind = "property";
    return <span className={styles[kind]} key={`${token}-${index}`}>{token}</span>;
  });
}

function CodeEditor({ filename, label, lines }) {
  return (
    <figure className={styles.editor} aria-label={label}>
      <figcaption className={styles.editorBar}>
        <span className={styles.windowDots} aria-hidden="true"><i /><i /><i /></span>
        <span className={styles.fileName}><b>JS</b>{filename}</span>
        <span className={styles.editorMenu} aria-hidden="true">•••</span>
      </figcaption>
      <div className={styles.codeScroller}>
        <pre className={styles.codeBlock}>{lines.map((line, index) => (
          <code className={styles.codeLine} key={`${filename}-${index}`}>
            <span className={styles.lineNumber} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <span>{highlightCode(line) || " "}</span>
          </code>
        ))}</pre>
      </div>
    </figure>
  );
}

// eyebrow é um par L(pt, en): o ícone sai sempre do texto em português, para não mudar com o idioma.
function SectionHeading({ eyebrow, title, id }) {
  const t = useT();
  return (
    <div className={styles.sectionHeading}>
      <span><SectionIcon label={eyebrow.pt} /></span>
      <div><p>{t(eyebrow)}</p><h2 id={id}>{title}</h2></div>
    </div>
  );
}

const caseNav = [
  ["01", L("Problema", "Problem"), "problem-title"],
  ["02", L("Fluxo", "Flow"), "flow-title"],
  ["03", L("Preview", "Preview"), "preview-title"],
  ["04", L("Nível padrão", "Default tier"), "open-title"],
  ["05", L("Arquitetura", "Architecture"), "architecture-title"],
  ["06", L("Resultado", "Result"), "result-title"],
];

export default function AccessExpirationCase() {
  const t = useT();
  return (
    <div className={styles.page} id="top">
      <CaseHeader styles={styles} />

      <main>
        <CaseHero
          slug="account-manager-remocao-acesso"
          title={t("Expiração automática de acessos", "Automatic access expiration")}
          summary={t("Automação backend que controla a validade de cada vínculo do aluno (empresa, nível, turma e módulo) e sincroniza as mudanças de acesso com o Moodle.", "A backend automation that tracks when each of a student's enrollments expires (company, tier, class and module) and syncs access changes with Moodle.")}
          address={t("cadastro do aluno · dados fictícios", "student record · sample data")}
          screen={<ExpirationScreen />}
        />

        <ReadingGuide
          className={styles.section}
          highlight={{ icon: "shield", value: t("Por vínculo", "Per enrollment"), text: t("cada acesso vence na sua data, com histórico e simulação antes de aplicar", "each access expires on its own date, with history and a dry run before anything is applied"), href: "#result-title" }}
          minutes={6}
          plain={t(
            ["Numa plataforma de cursos, um aluno pode ter vários acessos ao mesmo tempo (empresa, turma, nível, módulos), e cada um vence numa data diferente. Desligar o aluno inteiro quando só um deles vence seria um erro.", "Criei uma automação que confere o que venceu, desliga só aquele acesso, guarda o histórico e avisa a plataforma de aulas. Antes de aplicar, dá para simular e ver o que ela faria."],
            ["On a course platform, a student can have several kinds of access at once (company, class, tier, modules), and each one expires on a different date. Shutting off the whole student when only one of them runs out would be a mistake.", "I built an automation that checks what has expired, turns off just that access, keeps the history and lets the lessons platform know. Before applying anything, you can do a dry run and see what it would do."],
          )}
          plainLink={{ label: t("Ver o resultado", "See the result"), href: "#result-title" }}
          technical={t(
            ["Node.js + Sequelize + PostgreSQL, com a data de expiração em cada relação (não no aluno)", "Modo preview: o mesmo fluxo planeja sem gravar nada", "Transaction no banco local e reexecução segura (sem duplicar vínculos)", "Sincronização com cohorts do Moodle pela API de Web Services"],
            ["Node.js + Sequelize + PostgreSQL, with the expiration date on each enrollment (not on the student)", "Preview mode: the same flow plans everything without writing anything", "Transaction on the local database and safe re-runs (no duplicate enrollments)", "Sync with Moodle cohorts through the Web Services API"],
          )}
          technicalLink={{ label: t("Ir para o fluxo de expiração", "Jump to the expiration flow"), href: "#flow-title" }}
        />

        <div className={styles.leadStatement}>
          <span>{t("Decisão central", "Key decision")}</span>
          <blockquote>{t("A expiração pertence à relação — não ao aluno inteiro.", "Expiration belongs to the enrollment — not to the whole student.")}</blockquote>
        </div>

        <nav className={styles.caseNav} aria-label={t("Etapas do estudo de caso", "Case study steps")}>
          {caseNav.map(([number, label, target]) => <a href={`#${target}`} key={number}><span><Icon label={label.pt} /></span><strong>{t(label)}</strong><b aria-hidden="true"><Icon name="down" /></b></a>)}
        </nav>

        <section className={styles.section} aria-labelledby="problem-title">
          <SectionHeading eyebrow={L("Contexto e problema", "Context and problem")} title={t("Um aluno, diferentes prazos de acesso", "One student, different access deadlines")} id="problem-title" />
          <div className={styles.twoColumns}>
            <div className={styles.prose}>{t(
              <>
                <p>Um mesmo aluno pode estar ligado a uma empresa, a um nível de acesso, a uma turma e a módulos específicos. Esses vínculos não precisam terminar juntos.</p>
                <p>Colocar uma única data no cadastro do aluno simplificaria demais a regra: ao vencer um acesso, outros ainda válidos poderiam ser afetados. A solução foi guardar <code>expiresAt</code> e <code>isActive</code> em cada relação.</p>
              </>,
              <>
                <p>The same student can be linked to a company, an access tier, a class and specific modules. Those enrollments don&apos;t have to end at the same time.</p>
                <p>Putting a single date on the student record would oversimplify the rule: when one access expired, others that were still valid could get caught in the crossfire. The fix was to store <code>expiresAt</code> and <code>isActive</code> on each enrollment.</p>
              </>,
            )}</div>
            <aside className={styles.callout}><span>{t("O que muda", "What changes")}</span><strong>{t("O vínculo expira. O aluno continua existindo.", "The enrollment expires. The student stays.")}</strong><p>{t("Cada relação é avaliada e atualizada de forma independente.", "Each enrollment is checked and updated on its own.")}</p></aside>
          </div>
          <div className={styles.relationGrid}>
            {relationCards.map(([label, model, description]) => <article key={model}><span>{t(label)}</span><strong>{model}</strong><p>{t(description)}</p><small>expiresAt · isActive</small></article>)}
          </div>
        </section>

        <section className={styles.section} aria-labelledby="flow-title">
          <SectionHeading eyebrow={L("Como funciona", "How it works")} title={t("Da data vencida à ação correta", "From an expired date to the right action")} id="flow-title" />
          <ol className={styles.processGrid}>
            {expirationFlow.map(([icon, title, text]) => <li key={icon}><span><Icon name={icon} /></span><div><h3>{t(title)}</h3><p>{t(text)}</p></div></li>)}
          </ol>
          <div className={styles.codeNarrative}>
            <div className={styles.codeCopy}><span>{t("Regra no banco", "Rule in the database")}</span><h3>{t("Vencido e ainda ativo", "Expired but still active")}</h3>{t(
              <><p>O DAO recebe um model Sequelize e procura relações cuja data já chegou. O filtro também considera vínculos em que o estado ativo ainda está nulo, preservando o comportamento atual da aplicação.</p><p>A atualização posterior altera apenas <code>isActive</code>; a data original permanece no vínculo para rastreabilidade.</p></>,
              <><p>The DAO takes a Sequelize model and looks for enrollments whose date has arrived. The filter also covers enrollments where the active flag is still null, preserving how the app already behaves.</p><p>The follow-up update only changes <code>isActive</code>; the original date stays on the enrollment for traceability.</p></>,
            )}</div>
            <CodeEditor filename="ExpirationDao.js" label={t("Trecho simplificado da detecção de relações expiradas", "Simplified excerpt of the expired enrollment detection")} lines={detectionCode} />
          </div>
          <p className={styles.codeDisclaimer}>{t("Trechos reais simplificados. Informações internas e sensíveis foram removidas.", "Real, simplified excerpts. Internal and sensitive information has been removed.")}</p>
        </section>

        <section className={`${styles.section} ${styles.previewSection}`} aria-labelledby="preview-title">
          <SectionHeading eyebrow={L("Segurança operacional", "Operational safety")} title={t("Simular antes de aplicar", "Dry run before applying")} id="preview-title" />
          <div className={styles.previewGrid}>
            <div className={styles.previewPanel}><span>preview = 1</span><strong>{t("Analisar", "Analyze")}</strong><ul>{t(["detecta relações vencidas;", "monta o plano de ações;", "faz as consultas necessárias;", "não persiste mudanças;", "não adiciona membros no Moodle."], ["detects expired enrollments;", "builds the action plan;", "runs the queries it needs;", "doesn't save any changes;", "doesn't add members in Moodle."]).map((item) => <li key={item}>{item}</li>)}</ul></div>
            <div className={`${styles.previewPanel} ${styles.applyPanel}`}><span>preview = 0</span><strong>{t("Aplicar", "Apply")}</strong><ul>{t(["desativa os vínculos vencidos;", "trata a regra do nível padrão;", "registra o histórico;", "executa o plano de sincronização."], ["deactivates the expired enrollments;", "handles the default tier rule;", "records the history;", "runs the sync plan."]).map((item) => <li key={item}>{item}</li>)}</ul></div>
          </div>
          <div className={styles.codeNarrativeReverse}>
            <CodeEditor filename="ExpirationService.js" label={t("Trecho simplificado do modo preview", "Simplified excerpt of preview mode")} lines={previewCode} />
            <div className={styles.codeCopy}><span>{t("Decisão explícita", "Explicit decision")}</span><h3>{t("Planejar não significa alterar", "Planning doesn't mean changing")}</h3>{t(
              <><p>O mesmo fluxo identifica o impacto nos dois modos. Quando o preview está ativo, ele relata o que faria e segue para a próxima relação sem chamar a persistência.</p><p>A resposta informa o plano e quantas inclusões seriam realizadas no Moodle.</p></>,
              <><p>The same flow works out the impact in both modes. With preview on, it reports what it would do and moves on to the next enrollment without touching persistence.</p><p>The response shows the plan and how many additions would be made in Moodle.</p></>,
            )}</div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="open-title">
          <SectionHeading eyebrow={L("Regra de negócio", "Business rule")} title={t("Do nível expirado para o acesso padrão", "From an expired tier to default access")} id="open-title" />
          <div className={styles.twoColumns}>
            <div className={styles.prose}>{t(
              <><p>Quando um vínculo de Tier expira, a relação anterior fica inativa e mantém sua data de expiração. Em seguida, o sistema localiza o nível padrão e garante que o aluno tenha esse vínculo ativo.</p><p>Se o vínculo com o nível padrão já existe, ele é reativado e fica sem prazo de expiração. Se ainda não existe, é criado. As duas mudanças deixam registros próprios no histórico: expiração e movimentação para o nível padrão.</p></>,
              <><p>When a Tier enrollment expires, the previous enrollment goes inactive and keeps its expiration date. Then the system finds the default tier and makes sure the student has that enrollment active.</p><p>If the default tier enrollment already exists, it gets reactivated with no expiration date. If it doesn&apos;t exist yet, it&apos;s created. Both changes leave their own records in the history: the expiration and the move to the default tier.</p></>,
            )}</div>
            <Pipeline vertical steps={[{ icon: "history", label: t("Tier anterior", "Previous tier"), note: "isActive: false" }, { icon: "file", label: t("Histórico", "History"), note: t("Expiração e mudança de nível", "Expiration and tier change") }, { icon: "refresh", label: t("Nível padrão", "Default tier"), note: t("reutilizar ou criar", "reuse or create") }]} />
          </div>
          <div className={styles.codeNarrative}>
            <div className={styles.codeCopy}><span>{t("Execução recorrente", "Recurring run")}</span><h3>{t("Sem duplicar o vínculo padrão", "No duplicate default enrollment")}</h3><p>{t("A rotina procura primeiro pela combinação aluno + Tier. Reexecutar o processo não cria uma nova relação quando ela já existe: o registro é reutilizado e colocado no estado esperado.", "The job first looks up the student + Tier combination. Re-running the process doesn't create a new enrollment when one already exists: the record is reused and put into the expected state.")}</p></div>
            <CodeEditor filename="ExpirationDao.js" label={t("Trecho simplificado da ativação do nível padrão", "Simplified excerpt of the default tier activation")} lines={openTierCode} />
          </div>
        </section>

        <section className={styles.section} aria-labelledby="architecture-title">
          <SectionHeading eyebrow={L("Arquitetura", "Architecture")} title={t("Responsabilidades separadas, fluxo rastreável", "Separate responsibilities, traceable flow")} id="architecture-title" />
          <Pipeline steps={architecture.map((step) => ({ ...step, label: t(step.label) }))} label={t("Fluxo do endpoint até o Moodle", "Flow from the endpoint to Moodle")} />
          <div className={styles.architectureGrid}>
            {t(
              [["Entrada", "Endpoint, autorização e validação", "Uma rota autenticada valida o parâmetro de preview antes de entregar a operação ao controller."], ["Orquestração", "Controller + transaction", "O controller abre a transaction Sequelize, inicia o service e monta a resposta com plano e execução."], ["Regra", "Service", "Coordena as relações, o nível padrão, o histórico e a construção do plano de sincronização."], ["Persistência", "DAO", "Consulta vencimentos, atualiza os vínculos pela chave real do model e grava o histórico."]],
              [["Entry point", "Endpoint, authorization and validation", "An authenticated route validates the preview parameter before handing the operation to the controller."], ["Orchestration", "Controller + transaction", "The controller opens the Sequelize transaction, kicks off the service and builds the response with the plan and the run."], ["Rules", "Service", "Coordinates the enrollments, the default tier, the history and building the sync plan."], ["Persistence", "DAO", "Queries expirations, updates enrollments by the model's real key and writes the history."]],
            ).map(([kicker, title, text]) => <article key={title}><span>{kicker}</span><h3>{title}</h3><p>{text}</p></article>)}
          </div>
          <div className={styles.boundaryNote}><span>{t("Limite transacional", "Transaction boundary")}</span><p>{t("A transaction controla as mudanças no banco local. O Moodle é um sistema externo: uma operação aceita por sua API não é desfeita automaticamente por um rollback do Sequelize.", "The transaction covers changes to the local database. Moodle is an external system: an operation its API has accepted isn't automatically undone by a Sequelize rollback.")}</p></div>

          <div className={styles.challengeHeader}><span>{t("Desafios técnicos", "Technical challenges")}</span><h3>{t("Detalhes que impedem uma automação ingênua", "Details that rule out a naive automation")}</h3></div>
          <div className={styles.challengeGrid}>
            <article><b><Icon name="link" /></b><h4>{t("Relações independentes", "Independent enrollments")}</h4><p>{t("Não existe apenas “aluno expirado”; cada tipo de vínculo precisa ser avaliado separadamente.", "There's no such thing as just an “expired student”; each kind of enrollment has to be checked separately.")}</p></article>
            <article><b><Icon name="key" /></b><h4>{t("Chaves reais do model", "The model's real keys")}</h4><p>{t(<>O DAO lê as chaves primárias configuradas no Sequelize, sem assumir que toda associação é identificada apenas por um campo chamado <code>id</code>.</>, <>The DAO reads the primary keys configured in Sequelize, without assuming every association is identified by a single field called <code>id</code>.</>)}</p></article>
            <article><b><Icon name="refresh" /></b><h4>{t("Reexecução segura", "Safe re-runs")}</h4><p>{t("O vínculo padrão é reutilizado quando já existe, e as ações no Moodle são deduplicadas antes da aplicação.", "The default enrollment is reused when it already exists, and Moodle actions are deduplicated before they're applied.")}</p></article>
            <article><b><Icon name="history" /></b><h4>{t("Histórico preservado", "History preserved")}</h4><p>{t("Cada expiração registra relação, alvo, ação e contexto; a data original não é apagada.", "Every expiration records the enrollment, target, action and context; the original date is never erased.")}</p></article>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="moodle-title">
          <SectionHeading eyebrow={L("Integração Moodle", "Moodle integration")} title={t("Sincronização com o grupo padrão no Moodle", "Syncing with the default group in Moodle")} id="moodle-title" />
          <div className={styles.twoColumns}>
            <div className={styles.prose}>{t(
              <><p>Quando um nível de acesso vence, a rotina identifica o usuário e o grupo padrão no Moodle. Depois, valida e deduplica as ações antes de aplicar a mudança.</p><p>A sincronização adiciona o aluno ao grupo padrão.</p></>,
              <><p>When an access tier expires, the job identifies the user and the default group in Moodle. Then it validates and deduplicates the actions before applying the change.</p><p>The sync adds the student to the default group.</p></>,
            )}</div>
            <div className={styles.syncCard}><span>{t("Plano atual", "Current plan")}</span><Pipeline vertical steps={[{ icon: "history", label: t("Tier expirado", "Expired tier") }, { icon: "search", label: t("Resolver usuário e cohort", "Resolve user and cohort") }, { icon: "plus", label: "ADD_TO_COHORT" }, { icon: "learning", label: "Moodle" }]} /></div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.resultSection}`} aria-labelledby="result-title">
          <SectionHeading eyebrow={L("Participação e resultado", "My role and result")} title={t("Regra operacional transformada em processo controlado", "An operational rule turned into a controlled process")} id="result-title" />
          <div className={styles.roleResultGrid}>
            <article><span>{t("Minha participação", "My role")}</span><p>{t("Análise da regra, modelagem e backend em Node.js e Sequelize, com preview, histórico e integração com o Moodle. Também fiz a tela de cadastro em React, onde se informa a data de expiração de cada vínculo.", "Analyzing the rule, data modeling and the Node.js and Sequelize backend, with preview, history and the Moodle integration. I also built the React form where the expiration date of each enrollment is set.")}</p></article>
            <article><span>{t("Resultado", "Result")}</span><p>{t("Cada acesso vence na sua própria data, com histórico guardado e simulação antes de aplicar. Menos trabalho manual.", "Each access expires on its own date, with the history saved and a dry run before applying. Less manual work.")}</p></article>
          </div>
          <div className={styles.outcomeGrid}>
            {t(["Menos tratamento manual", "Regras aplicadas por relação", "Histórico preservado", "Preview antes da aplicação", "Integração com o Moodle", "Processo auditável"], ["Less manual handling", "Rules applied per enrollment", "History preserved", "Preview before applying", "Moodle integration", "Auditable process"]).map((item) => <span key={item}>{item}</span>)}
          </div>

          <div className={styles.learningBlock}>
            <span>{t("Aprendizados", "Lessons learned")}</span>
            <div>{t(
              [["Modelagem importa", "A data precisava pertencer ao vínculo para representar a regra real."], ["Reexecutar faz parte do desenho", "Uma automação precisa reconhecer estados já tratados sem gerar duplicidade."], ["Sistemas têm limites diferentes", "Banco local e API externa não compartilham o mesmo rollback."], ["Preview reduz risco", "Separar análise de aplicação torna a operação mais segura."]],
              [["Modeling matters", "The date had to belong to the enrollment to reflect the real rule."], ["Re-running is part of the design", "An automation has to recognize states it already handled without creating duplicates."], ["Systems have different boundaries", "A local database and an external API don't share the same rollback."], ["Preview lowers the risk", "Separating analysis from applying makes the operation safer."]],
            ).map(([title, text]) => <article key={title}><strong>{title}</strong><p>{text}</p></article>)}</div>
          </div>
          <div className={styles.techGrid} aria-label={t("Tecnologias confirmadas no projeto", "Technologies used in the project")}>
            {["JavaScript", "Node.js", "React.js", "Express", "Sequelize", "PostgreSQL", "REST APIs", "Moodle Web Services"].map((tech) => <span key={tech}>{tech}</span>)}
          </div>
        </section>
      </main>

      <CaseFloatingActions sections={[
        { href: "#problem-title", label: t("Contexto e problema", "Context and problem") }, { href: "#flow-title", label: t("Fluxo de expiração", "Expiration flow") },
        { href: "#preview-title", label: t("Simulação segura", "Safe dry run") }, { href: "#open-title", label: t("Regra do nível padrão", "Default tier rule") },
        { href: "#architecture-title", label: t("Arquitetura", "Architecture") }, { href: "#moodle-title", label: t("Integração Moodle", "Moodle integration") },
        { href: "#result-title", label: t("Resultado", "Result") },
      ]} />
      <footer className={styles.footer}><span>© {new Date().getFullYear()} Cauã · bycauãzin</span><Link href="/projetos">{t("Ver todos os projetos", "See all projects")}</Link></footer>
    </div>
  );
}
