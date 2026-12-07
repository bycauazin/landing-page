"use client";

import Link from "next/link";
import { L, useT } from "../../i18n/use-lang";
import CaseHeader from "./case-header";
import CaseHero from "./case-hero";
import { WorkbookScreen } from "./hero-screens";
import { Icon, SectionIcon } from "./case-icons";
import { ReadingGuide, Pipeline } from "./case-shared";
import CaseFloatingActions from "./case-floating-actions";
import styles from "./exportacao-diaria-case.module.css";

const pipeline = [
  ["data", L("Coletar", "Collect"), L("Consultar dados de um sistema de gestão de cursos e do Moodle.", "Query data from a course management system and from Moodle.")],
  ["link", L("Relacionar", "Link"), L("Cruzar fontes e construir estruturas derivadas para o arquivo.", "Cross-reference sources and build derived structures for the file.")],
  ["file", L("Gerar", "Generate"), L("Criar um workbook com abas, cabeçalhos e datas formatadas.", "Create a workbook with sheets, headers and formatted dates.")],
  ["copy", L("Combinar", "Merge"), L("Incorporar planilhas auxiliares e preservar suas referências.", "Bring in helper spreadsheets and keep their references intact.")],
  ["upload", L("Publicar", "Publish"), L("Enviar o arquivo final ao SharePoint e comunicar o resultado.", "Send the final file to SharePoint and report the result.")],
];

const orchestrationCode = [
  "const { all, metadata } = await this._fetchAllData(warnings);",
  "await this._buildCourseCompanyTable(all, warnings);",
  "",
  "const moduleMap =",
  "    await this._addModulesFromCompetencyTemplates(all);",
  "await this._addStudentModulesFromCompetencyPlans(all, moduleMap);",
  "await this._enrichCompaniesWithCourseCategoryId(all, warnings);",
  "await this._enrichStudentsWithAccessInfo(all, warnings);",
  "",
  "const baseBuffer = await this.excelService.generateExcel(all);",
  "const { finalBuffer, mergeStats } =",
  "    await this._mergeExtraAttachments(baseBuffer);",
  "return this._uploadAndSave(finalBuffer, all, metadata, mergeStats);",
];

const workbookCode = [
  "const workbook = new ExcelJS.Workbook();",
  "",
  "for (const table of EXPORT_TABLES) {",
  "    const sheet = workbook.addWorksheet(table);",
  "    const rows = dataByTable[table] || [];",
  "",
  "    const headers = Array.from(rows.reduce((set, row) => {",
  "        Object.keys(row).forEach((key) => set.add(key));",
  "        return set;",
  "    }, new Set()));",
  "",
  "    sheet.addRow(headers);",
  "    sheet.views = [{ state: \"frozen\", ySplit: 1 }];",
  "}",
  "return workbook.xlsx.writeBuffer();",
];

const formulaCode = [
  "for (const [oldName, newName] of Object.entries(renameMap)) {",
  "    const escapedName = oldName.replace(/[^a-z0-9_]/gi, \"\\\\$&\");",
  "    const pattern = new RegExp(`\\\\b${escapedName}!`, \"gi\");",
  "    newFormula = newFormula.replace(pattern, `${newName}!`);",
  "}",
  "",
  "if (newFormula !== oldFormula) {",
  "    cell.value = { formula: newFormula };",
  "    formulasUpdated++;",
  "}",
];

const tokenPattern = /(\"(?:[^\"\\]|\\.)*\"|'(?:[^'\\]|\\.)*'|`[^`]*`|\b(?:async|await|const|return|if|true|false|null|new|throw|for|of)\b|\b(?:generateExcel|writeBuffer|addWorksheet|addRow|reduce|forEach|add|replace|entries|RegExp|_fetchAllData|_uploadAndSave|_mergeExtraAttachments)\b|\b(?:workbook|sheet|rows|headers|warnings|metadata|all|finalBuffer|mergeStats|newFormula|oldFormula|escapedName|renameMap|cell|formulasUpdated)\b)/g;

function highlightCode(line) {
  return line.split(tokenPattern).filter(Boolean).map((token, index) => {
    let kind = "plain";
    if (/^[\"'`]/.test(token)) kind = "string";
    else if (/^(async|await|const|return|if|true|false|null|new|throw|for|of)$/.test(token)) kind = "keyword";
    else if (/^(generateExcel|writeBuffer|addWorksheet|addRow|reduce|forEach|add|replace|entries|RegExp|_fetchAllData|_uploadAndSave|_mergeExtraAttachments)$/.test(token)) kind = "method";
    else if (/^(workbook|sheet|rows|headers|warnings|metadata|all|finalBuffer|mergeStats|newFormula|oldFormula|escapedName|renameMap|cell|formulasUpdated)$/.test(token)) kind = "property";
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
  return <div className={styles.sectionHeading}><span><SectionIcon label={eyebrow.pt} /></span><div><p>{t(eyebrow)}</p><h2 id={id}>{title}</h2></div></div>;
}

const caseNav = [["01", L("Problema", "Problem"), "problem-title"], ["02", L("Pipeline", "Pipeline"), "pipeline-title"], ["03", L("Workbook", "Workbook"), "workbook-title"], ["04", L("Merge", "Merge"), "merge-title"], ["05", L("Arquitetura", "Architecture"), "architecture-title"], ["06", L("Resultado", "Result"), "result-title"]];

export default function ExportacaoDiariaCase() {
  const t = useT();
  return (
    <div className={styles.page} id="top">
      <CaseHeader styles={styles} />

      <main>
        <CaseHero
          slug="account-manager-exportacao-excel"
          title={t("Exportação automatizada para Excel", "Automated Excel export")}
          summary={t("Automatizei a consolidação de dados de cursos, registros do Moodle e planilhas auxiliares em um arquivo Excel publicado no SharePoint.", "I automated consolidating course data, Moodle records and helper spreadsheets into an Excel file published on SharePoint.")}
          address={t("SharePoint · dados fictícios", "SharePoint · sample data")}
          screen={<WorkbookScreen />}
        />

        <ReadingGuide
          className={styles.section}
          highlight={{ icon: "clock", value: t("A cada hora", "Every hour"), text: t("o Excel se monta sozinho e é publicado no SharePoint", "the Excel file builds itself and gets published to SharePoint"), href: "#result-title" }}
          minutes={6}
          plain={t(
            ["Uma equipe precisava de uma planilha de Excel com informações de alunos e cursos que estavam espalhadas em três lugares diferentes. Montar esse arquivo à mão era demorado e fácil de errar.", "Construí uma rotina que roda sozinha de hora em hora: busca os dados nos três lugares, junta tudo, monta a planilha e publica no SharePoint, onde a equipe já trabalhava. Se algo dá errado, ela avisa."],
            ["A team needed an Excel spreadsheet with student and course information that was scattered across three different places. Putting that file together by hand was slow and easy to get wrong.", "I built a job that runs on its own every hour: it pulls the data from all three places, joins it, builds the spreadsheet and publishes it to SharePoint, where the team already worked. If something goes wrong, it lets you know."],
          )}
          plainLink={{ label: t("Ver o resultado", "See the result"), href: "#result-title" }}
          technical={t(
            ["Node.js lendo PostgreSQL e MySQL (Moodle) com paginação", "Workbook gerado em memória com ExcelJS, uma aba por conjunto de dados", "Merge de planilhas do SharePoint reescrevendo as fórmulas quando uma aba muda de nome", "Agendamento + worker thread para não travar a API; publicação pelo Microsoft Graph"],
            ["Node.js reading PostgreSQL and MySQL (Moodle) with pagination", "Workbook generated in memory with ExcelJS, one sheet per dataset", "Merging SharePoint spreadsheets and rewriting formulas when a sheet gets renamed", "Scheduling + a worker thread so the API doesn't freeze; publishing through Microsoft Graph"],
          )}
          technicalLink={{ label: t("Ir para o pipeline", "Jump to the pipeline"), href: "#pipeline-title" }}
        />

        <div className={styles.leadStatement}><span>{t("Decisão central", "Key decision")}</span><blockquote>{t("O arquivo não é apenas exportado. Ele é construído a partir de fontes que precisam ser reconciliadas.", "The file isn't just exported. It's built from sources that have to be reconciled.")}</blockquote></div>

        <nav className={styles.caseNav} aria-label={t("Etapas do estudo de caso", "Case study steps")}>
          {caseNav.map(([number, label, target]) => <a href={`#${target}`} key={number}><span><Icon label={label.pt} /></span><strong>{t(label)}</strong><b aria-hidden="true"><Icon name="down" /></b></a>)}
        </nav>

        <section className={styles.section} aria-labelledby="problem-title">
          <SectionHeading eyebrow={L("Contexto e problema", "Context and problem")} title={t("Informações úteis, mas distribuídas", "Useful information, but scattered")} id="problem-title" />
          <div className={styles.twoColumns}>
            <div className={styles.prose}>{t(
              <><p>Os dados necessários para as análises estavam divididos entre um sistema de gestão de cursos, o Moodle e planilhas no SharePoint.</p><p>Gerar o Excel exigia mais do que copiar tabelas. Era preciso consultar fontes com estruturas diferentes, relacionar registros, criar dados derivados e entregar um arquivo consistente para consumo posterior.</p></>,
              <><p>The data needed for analysis was split between a course management system, Moodle and spreadsheets on SharePoint.</p><p>Generating the Excel file took more than copying tables. It meant querying sources with different structures, linking records, creating derived data and delivering a consistent file for whoever used it next.</p></>,
            )}</div>
            <aside className={styles.callout}><span>{t("O desafio", "The challenge")}</span><strong>{t("Transformar várias fontes em um único contrato de dados.", "Turning several sources into a single data contract.")}</strong><p>{t("Sem esconder que cada origem possui regras, formatos e limites próprios.", "Without pretending each source doesn't have its own rules, formats and limits.")}</p></aside>
          </div>
          <div className={styles.sourceGrid}>
            <article><span><Icon name="server" /></span><strong>{t("Sistema de gestão de cursos", "Course management system")}</strong><p>{t("Dados relacionais consultados no PostgreSQL por meio dos DAOs da aplicação.", "Relational data queried from PostgreSQL through the app's DAOs.")}</p><small>{t("Cadastros e vínculos locais", "Local records and enrollments")}</small></article>
            <article><span><Icon name="learning" /></span><strong>Moodle</strong><p>{t("Tabelas permitidas lidas do MySQL com paginação, filtros e ordenação controlada.", "Allowed tables read from MySQL with pagination, filters and controlled sorting.")}</p><small>{t("Uso e estruturas educacionais", "Usage and course structures")}</small></article>
            <article><span><Icon name="folder" /></span><strong>SharePoint</strong><p>{t("Workbooks auxiliares obtidos pelo Microsoft Graph e incorporados ao arquivo final.", "Helper workbooks fetched through Microsoft Graph and merged into the final file.")}</p><small>{t("Fontes complementares", "Supporting sources")}</small></article>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="pipeline-title">
          <SectionHeading eyebrow={L("Pipeline", "Pipeline")} title={t("Da coleta à publicação", "From collection to publishing")} id="pipeline-title" />
          <ol className={styles.pipelineGrid}>{pipeline.map(([icon, title, description]) => <li key={icon}><span><Icon name={icon} /></span><h3>{t(title)}</h3><p>{t(description)}</p></li>)}</ol>
          <div className={styles.codeNarrative}>
            <div className={styles.codeCopy}><span>{t("Orquestração", "Orchestration")}</span><h3>{t("Uma sequência explícita de transformações", "An explicit sequence of transformations")}</h3>{t(
              <><p>O job coleta as fontes, constrói relações derivadas, enriquece registros, gera o Excel base, combina os anexos e só então publica o resultado.</p><p>Cada etapa tem uma responsabilidade visível e pode produzir avisos para o relatório final da execução.</p></>,
              <><p>The job collects the sources, builds derived relationships, enriches records, generates the base Excel file, merges the attachments and only then publishes the result.</p><p>Each step has a clear responsibility and can raise warnings for the run&apos;s final report.</p></>,
            )}</div>
            <CodeEditor filename="ExportExcelDaily.js" label={t("Trecho simplificado da orquestração da exportação", "Simplified excerpt of the export orchestration")} lines={orchestrationCode} />
          </div>
          <p className={styles.codeDisclaimer}>{t("Trechos reais simplificados. Informações internas e sensíveis foram removidas.", "Real, simplified excerpts. Internal and sensitive information has been removed.")}</p>
        </section>

        <section className={styles.section} aria-labelledby="workbook-title">
          <SectionHeading eyebrow={L("Geração do arquivo", "File generation")} title={t("Um workbook preparado para continuar sendo usado", "A workbook built to stay useful")} id="workbook-title" />
          <div className={styles.qualityGrid}>
            {t(
              [["Abas dinâmicas", "Cada conjunto configurado recebe sua própria worksheet."], ["Cabeçalhos completos", "A união das chaves de todas as linhas evita perder colunas que aparecem depois."], ["Datas legíveis", "Timestamps das duas origens são convertidos e formatados para o Excel."], ["Navegação", "A primeira linha fica congelada para manter os cabeçalhos durante a leitura."]],
              [["Dynamic sheets", "Each configured dataset gets its own worksheet."], ["Complete headers", "Merging the keys from every row means columns that show up later never get lost."], ["Readable dates", "Timestamps from both sources are converted and formatted for Excel."], ["Easy navigation", "The first row is frozen so the headers stay in view while you read."]],
            ).map(([title, text]) => <article key={title}><span>{title}</span><p>{text}</p></article>)}
          </div>
          <div className={styles.codeNarrativeReverse}>
            <CodeEditor filename="ExcelGeneratorService.js" label={t("Trecho simplificado da geração das abas do workbook", "Simplified excerpt of the workbook sheet generation")} lines={workbookCode} />
            <div className={styles.codeCopy}><span>ExcelJS</span><h3>{t("Estrutura criada em memória", "Structure built in memory")}</h3>{t(
              <><p>O serviço gera o workbook sem depender de um arquivo temporário como etapa principal. Ao final, entrega um buffer que pode seguir para o merge e para a publicação.</p><p>Quando uma fonte não possui registros, a aba continua existindo e indica o estado vazio.</p></>,
              <><p>The service builds the workbook without relying on a temp file as the main step. At the end it hands off a buffer that can go on to the merge and to publishing.</p><p>When a source has no records, the sheet still exists and shows that it&apos;s empty.</p></>,
            )}</div>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="merge-title">
          <SectionHeading eyebrow={L("Consolidação", "Consolidation")} title={t("Combinar planilhas sem quebrar suas fórmulas", "Merging spreadsheets without breaking their formulas")} id="merge-title" />
          <div className={styles.twoColumns}>
            <div className={styles.prose}>{t(
              <><p>Algumas fontes complementares já existiam como arquivos no SharePoint. O fluxo baixa esses workbooks, copia suas abas para o Excel base e ajusta nomes para respeitar limites e evitar duplicidades.</p><p>Renomear uma aba pode invalidar fórmulas que apontam para ela. Por isso, o merge mantém um mapa entre nomes antigos e novos, reescreve referências e registra quantas fórmulas foram verificadas ou atualizadas.</p></>,
              <><p>Some supporting sources already existed as files on SharePoint. The flow downloads those workbooks, copies their sheets into the base Excel file and adjusts names to stay within limits and avoid duplicates.</p><p>Renaming a sheet can break formulas that point to it. So the merge keeps a map of old and new names, rewrites the references and logs how many formulas were checked or updated.</p></>,
            )}</div>
            <Pipeline vertical steps={[{ icon: "file", label: t("Excel base", "Base Excel file") }, { icon: "copy", label: t("Planilhas auxiliares", "Helper spreadsheets") }, { icon: "sliders", label: t("Abas renomeadas", "Renamed sheets") }, { icon: "check", label: t("Fórmulas ajustadas", "Formulas fixed") }]} />
          </div>
          <div className={styles.codeNarrative}>
            <div className={styles.codeCopy}><span>{t("Integridade", "Integrity")}</span><h3>{t("Referências acompanham o novo nome da aba", "References follow the sheet's new name")}</h3><p>{t("O serviço percorre o mapa de renomeação e troca apenas referências de worksheet. Quando a fórmula muda, o valor da célula é atualizado e contabilizado no relatório do merge.", "The service walks through the rename map and swaps only worksheet references. When a formula changes, the cell value is updated and counted in the merge report.")}</p></div>
            <CodeEditor filename="ExcelMergeService.js" label={t("Trecho simplificado da atualização de referências em fórmulas", "Simplified excerpt of updating formula references")} lines={formulaCode} />
          </div>
        </section>

        <section className={styles.section} aria-labelledby="architecture-title">
          <SectionHeading eyebrow={L("Arquitetura e operação", "Architecture and operations")} title={t("Uma rotina recorrente que não bloqueia a API", "A recurring job that doesn't block the API")} id="architecture-title" />
          <div className={styles.architectureFlow} aria-label={t("Arquitetura da exportação", "Export architecture")}>
            <Pipeline steps={[{ icon: "clock", label: "Scheduler" }, { icon: "server", label: "Worker thread" }, { icon: "layers", label: t("Serviços e DAOs", "Services and DAOs") }, { icon: "file", label: "ExcelJS" }, { icon: "plug", label: "Microsoft Graph" }, { icon: "folder", label: "SharePoint" }]} />
          </div>
          <div className={styles.architectureGrid}>
            {t(
              [["Agendamento", "Execução recorrente", "O nome histórico do projeto foi preservado no portfólio. Na configuração atual, o scheduler dispara a exportação a cada hora em produção."], ["Isolamento", "Worker dedicado", "O processamento roda em uma worker thread para que a criação do arquivo não bloqueie o processo principal da API."], ["Pré-condições", "Conexões verificadas", "PostgreSQL e MySQL são testados antes da coleta. Sem uma das fontes essenciais, o job não inicia a exportação."], ["Observabilidade", "Avisos e notificações", "A execução reúne avisos e envia um resumo de sucesso; uma falha global gera uma notificação própria."]],
              [["Scheduling", "Recurring runs", "The project's original name (\"daily\") was kept in the portfolio. In the current setup, the scheduler triggers the export every hour in production."], ["Isolation", "Dedicated worker", "Processing runs in a worker thread so building the file doesn't block the API's main process."], ["Preconditions", "Connections checked", "PostgreSQL and MySQL are tested before collecting. If an essential source is missing, the job doesn't start the export."], ["Observability", "Warnings and notifications", "Each run gathers warnings and sends a success summary; a global failure triggers its own notification."]],
            ).map(([kicker, title, text]) => <article key={title}><span>{kicker}</span><h3>{title}</h3><p>{text}</p></article>)}
          </div>
          <div className={styles.resilienceNote}><span>{t("Falha parcial", "Partial failure")}</span><p>{t("Quando uma consulta isolada ao sistema de gestão falha, a rotina registra o aviso e mantém aquela coleção vazia para continuar o fluxo. Erros que impedem a exportação completa são propagados e comunicados como falha.", "When a single query to the management system fails, the job logs a warning and leaves that collection empty so the flow can keep going. Errors that prevent a complete export are raised and reported as failures.")}</p></div>
          <div className={styles.challengeHeader}><span>{t("Desafios técnicos", "Technical challenges")}</span><h3>{t("O trabalho está nas bordas entre as fontes", "The real work is where the sources meet")}</h3></div>
          <div className={styles.challengeGrid}>
            <article><b><Icon name="data" /></b><h4>{t("Dois bancos", "Two databases")}</h4><p>{t("PostgreSQL e MySQL possuem estruturas e estratégias de consulta diferentes.", "PostgreSQL and MySQL have different structures and query strategies.")}</p></article>
            <article><b><Icon name="link" /></b><h4>{t("Dados derivados", "Derived data")}</h4><p>{t("Algumas abas dependem de relações construídas em memória a partir de mais de uma origem.", "Some sheets depend on relationships built in memory from more than one source.")}</p></article>
            <article><b><Icon name="file" /></b><h4>{t("Workbooks externos", "External workbooks")}</h4><p>{t("Abas, estilos e fórmulas precisam sobreviver ao processo de combinação.", "Sheets, styles and formulas have to survive the merge.")}</p></article>
            <article><b><Icon name="upload" /></b><h4>{t("Publicação remota", "Remote publishing")}</h4><p>{t("Autenticação, upload e resposta do Microsoft Graph fazem parte da entrega.", "Authentication, upload and the Microsoft Graph response are all part of delivery.")}</p></article>
          </div>
        </section>

        <section className={`${styles.section} ${styles.resultSection}`} aria-labelledby="result-title">
          <SectionHeading eyebrow={L("Participação e resultado", "My role and result")} title={t("De fontes dispersas para um arquivo centralizado", "From scattered sources to one central file")} id="result-title" />
          <div className={styles.roleResultGrid}>
            <article><span>{t("Minha participação", "My role")}</span><p>{t("Arquitetura e código da rotina: coleta nos dois bancos, geração e merge do Excel, publicação no SharePoint, agendamento e avisos.", "Architecture and code for the job: collecting from both databases, generating and merging the Excel file, publishing to SharePoint, scheduling and alerts.")}</p></article>
            <article><span>{t("Resultado", "Result")}</span><p>{t("O arquivo passou a sair sozinho, sempre no mesmo formato, e qualquer falha é avisada.", "The file now comes out on its own, always in the same format, and any failure gets flagged.")}</p></article>
          </div>
          <div className={styles.outcomeGrid}>{t(["Coleta recorrente", "Fontes reconciliadas", "Workbook padronizado", "Fórmulas preservadas", "Publicação centralizada", "Falhas comunicadas"], ["Recurring collection", "Reconciled sources", "Standardized workbook", "Formulas preserved", "Central publishing", "Failures reported"]).map((item) => <span key={item}>{item}</span>)}</div>
          <div className={styles.learningBlock}><span>{t("Aprendizados", "Lessons learned")}</span><div>{t(
            [["Exportar é modelar", "Um arquivo útil depende de relações e transformações, não apenas de consultas."], ["Planilhas também têm dependências", "Nomes de abas e fórmulas formam referências que precisam ser preservadas."], ["Rotinas pesadas pedem isolamento", "O worker reduz o impacto da exportação sobre a API principal."], ["Falhas precisam de contexto", "Avisos e resumos tornam a execução mais fácil de acompanhar."]],
            [["Exporting is modeling", "A useful file depends on relationships and transformations, not just queries."], ["Spreadsheets have dependencies too", "Sheet names and formulas form references that have to be preserved."], ["Heavy jobs need isolation", "The worker reduces the export's impact on the main API."], ["Failures need context", "Warnings and summaries make each run easier to follow."]],
          ).map(([title, text]) => <article key={title}><strong>{title}</strong><p>{text}</p></article>)}</div></div>
          <div className={styles.techGrid}>{["JavaScript", "Node.js", "ExcelJS", "Sequelize", "PostgreSQL", "MySQL", "Microsoft Graph", "SharePoint", "node-schedule", "Worker Threads"].map((tech) => <span key={tech}>{tech}</span>)}</div>
        </section>
      </main>

      <CaseFloatingActions sections={[
        { href: "#problem-title", label: t("Contexto e problema", "Context and problem") }, { href: "#pipeline-title", label: "Pipeline" },
        { href: "#workbook-title", label: t("Geração do workbook", "Workbook generation") }, { href: "#merge-title", label: t("Consolidação", "Consolidation") },
        { href: "#architecture-title", label: t("Arquitetura e operação", "Architecture and operations") }, { href: "#result-title", label: t("Resultado", "Result") },
      ]} />
      <footer className={styles.footer}><span>© {new Date().getFullYear()} Cauã · bycauãzin</span><Link href="/projetos">{t("Ver todos os projetos", "See all projects")}</Link></footer>
    </div>
  );
}
