"use client";

import Link from "next/link";
import { useT } from "../../i18n/use-lang";
import CaseHeader from "./case-header";
import CaseHero from "./case-hero";
import { Icon, SectionIcon } from "./case-icons";
import { ReadingGuide, Pipeline } from "./case-shared";
import CaseFloatingActions from "./case-floating-actions";
import styles from "./dashboard-sales-case.module.css";

// Trecho real simplificado: os nomes das medidas ficam em português, como no projeto original.
const daxCode = [
  "Faturamento = SUM('Vendas'[Total])",
  "Custo Total = SUM('Vendas'[Tot Cst])",
  "Lucro Total = SUM('Vendas'[Lucro])",
  "",
  "Margem =",
  "    DIVIDE([Lucro Total], [Faturamento], 0)",
  "",
  "Pedidos = DISTINCTCOUNT('Vendas'[Pedido])",
  "Ticket Médio = DIVIDE([Faturamento], [Pedidos], 0)",
];

const tokenPattern = /(\"(?:[^\"\\]|\\.)*\"|'(?:[^'\\]|\\.)*'|\b(?:SUM|DIVIDE|DISTINCTCOUNT)\b|\b(?:Faturamento|Custo Total|Lucro Total|Margem|Pedidos|Ticket Médio|Vendas|Total|Tot Cst|Lucro|Pedido)\b|\d+)/g;

function highlightDax(line) {
  return line.split(tokenPattern).filter(Boolean).map((token, index) => {
    let kind = "plain";
    if (/^[\"']/.test(token)) kind = "string";
    else if (/^(SUM|DIVIDE|DISTINCTCOUNT)$/.test(token)) kind = "method";
    else if (/^\d+$/.test(token)) kind = "number";
    else if (/^(Faturamento|Custo Total|Lucro Total|Margem|Pedidos|Ticket Médio|Vendas|Total|Tot Cst|Lucro|Pedido)$/.test(token)) kind = "property";
    return <span className={styles[kind]} key={`${token}-${index}`}>{token}</span>;
  });
}

function DaxEditor() {
  const t = useT();
  return (
    <figure className={styles.editor} aria-label={t("Medidas DAX simplificadas utilizadas no dashboard", "Simplified DAX measures used in the dashboard")}>
      <figcaption><span aria-hidden="true"><i /><i /><i /></span><b>DAX</b><strong>{t("Medidas comerciais", "Sales measures")}</strong></figcaption>
      <div><pre>{daxCode.map((line, index) => <code key={index}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><span>{highlightDax(line) || " "}</span></code>)}</pre></div>
    </figure>
  );
}

function SectionHeading({ eyebrow, title, id }) {
  return <div className={styles.sectionHeading}><span><SectionIcon label={eyebrow} /></span><div><p>{eyebrow}</p><h2 id={id}>{title}</h2></div></div>;
}

function DashboardMockup() {
  const t = useT();
  const bars = [42, 58, 49, 72];
  const kpis = t(
    [["Faturamento", "R$ 842 mil"], ["Custo total", "R$ 681 mil"], ["Lucro", "R$ 126 mil"], ["Margem", "15,0%"]],
    [["Revenue", "R$ 842K"], ["Total cost", "R$ 681K"], ["Profit", "R$ 126K"], ["Margin", "15.0%"]],
  );
  return (
    <div className={styles.dashboardMockup} aria-label={t("Representação demonstrativa do dashboard com valores fictícios", "Demo version of the dashboard with made-up values")}>
      <div className={styles.mockHeader}><div><span>{t("Dashboard de Vendas", "Sales Dashboard")}</span><small>{t("Visão comercial · dados fictícios", "Sales view · sample data")}</small></div><b>POWER BI</b></div>
      <div className={styles.mockFilters}>{t(["Mês: Todos", "Cliente: Todos", "Produto: Todos", "Origem: Todas"], ["Month: All", "Customer: All", "Product: All", "Source: All"]).map((filter) => <span key={filter}>{filter}<b>⌄</b></span>)}</div>
      <div className={styles.mockKpis}>
        {kpis.map(([label, value]) => <article key={label}><span>{label}</span><strong>{value}</strong><i /></article>)}
      </div>
      <div className={styles.mockMiddle}>
        <article className={styles.monthChart}><header><span>{t("Evolução mensal", "Monthly trend")}</span><small>{t("Faturamento · custo · lucro", "Revenue · cost · profit")}</small></header><div>{bars.map((height, index) => <div key={index}><i style={{ height: `${height}%` }} /><i style={{ height: `${height - 10}%` }} /><i style={{ height: `${Math.max(12, height - 35)}%` }} /><small>{t(["Mar", "Abr", "Mai", "Jun"], ["Mar", "Apr", "May", "Jun"])[index]}</small></div>)}</div></article>
        <article className={styles.donutPanel}><header><span>{t("Distribuição", "Breakdown")}</span><small>{t("Por pagamento", "By payment")}</small></header><div className={styles.donut}><strong>100%</strong></div><ul>{t(["Prazo", "À vista", "Não informado"], ["Installments", "Paid upfront", "Not stated"]).map((item) => <li key={item}><i />{item}</li>)}</ul></article>
      </div>
      <div className={styles.mockBottom}>
        <article><header><span>{t("Top produtos", "Top products")}</span><small>{t("Faturamento", "Revenue")}</small></header>{[["A", 88], ["B", 71], ["C", 57], ["D", 43]].map(([name, width]) => <div className={styles.rankBar} key={name}><span>{t("Produto", "Product")} {name}</span><i style={{ width: `${width}%` }} /></div>)}</article>
        <article><header><span>{t("Ranking de clientes", "Top customers")}</span><small>{t("Visão consolidada", "Consolidated view")}</small></header>{t(["Cliente Alfa", "Cliente Beta", "Cliente Gama", "Cliente Delta"], ["Customer Alpha", "Customer Beta", "Customer Gamma", "Customer Delta"]).map((name, index) => <div className={styles.clientRow} key={index}><b>0{index + 1}</b><span>{name}</span><strong>R$ —</strong></div>)}</article>
      </div>
    </div>
  );
}

export default function DashboardSalesCase() {
  const t = useT();
  return (
    <div className={styles.page} id="top">
      <CaseHeader styles={styles} />
      <main>
        <CaseHero
          slug="dashboard-vendas"
          summary={t("Painel comercial criado para transformar uma base consolidada em uma leitura clara de faturamento, custo, lucro, margem, produtos e clientes.", "A sales dashboard built to turn a consolidated dataset into a clear read on revenue, cost, profit, margin, products and customers.")}
          address={t("Power BI · dados fictícios", "Power BI · sample data")}
        />

        <ReadingGuide
          className={styles.section}
          highlight={{ icon: "chart", value: t("1 página", "1 page"), text: t("do resultado geral ao produto e ao cliente que o explicam", "from the big-picture result down to the product and customer behind it"), href: "#dashboard-title" }}
          minutes={4}
          plain={t(
            ["Uma planilha de vendas com pedidos, produtos, clientes e custos responde pouca coisa à primeira vista: são só linhas.", "Transformei essa base num painel de uma página só, que se lê de cima para baixo: primeiro quanto se vendeu, quanto custou e quanto sobrou; depois como isso mudou mês a mês; por fim, quais produtos e clientes explicam o resultado."],
            ["A sales spreadsheet full of orders, products, customers and costs doesn't tell you much at first glance: it's just rows.", "I turned that data into a single-page dashboard that reads top to bottom: first how much was sold, what it cost and what was left; then how that changed month by month; and finally which products and customers explain the result."],
          )}
          plainLink={{ label: t("Ver o painel", "See the dashboard"), href: "#dashboard-title" }}
          technical={t(
            ["Power Query para tratar e normalizar a base em Excel", "Modelo semântico com medidas DAX explícitas (DIVIDE em margem e ticket médio)", "Projeto salvo em PBIP, versionável como texto", "Filtros de mês, cliente, produto, origem e pagamento na mesma página"],
            ["Power Query to clean and normalize the Excel data", "Semantic model with explicit DAX measures (DIVIDE for margin and average ticket)", "Project saved as PBIP, version-controlled as text", "Month, customer, product, source and payment filters on the same page"],
          )}
          technicalLink={{ label: t("Ir para as medidas DAX", "Jump to the DAX measures"), href: "#metrics-title" }}
        />

        <div className={styles.leadStatement}><span>{t("Decisão central", "Key decision")}</span><blockquote>{t("O dashboard organiza a leitura comercial: do resultado geral até o produto ou cliente que explica esse resultado.", "The dashboard structures how sales are read: from the overall result down to the product or customer that explains it.")}</blockquote></div>

        <nav className={styles.caseNav} aria-label={t("Etapas do estudo de caso", "Case study steps")}>
          {[["01", t("Problema", "Problem"), "problem-title", "problem"], ["02", t("Dados", "Data"), "data-title", "data"], ["03", t("Indicadores", "KPIs"), "metrics-title", "chart"], ["04", "Dashboard", "dashboard-title", "chart"], ["05", t("Decisões", "Decisions"), "decisions-title", "sliders"], ["06", t("Resultado", "Result"), "result-title", "result"]].map(([number, label, target, icon]) => <a href={`#${target}`} key={number}><span><Icon name={icon} label={label} /></span><strong>{label}</strong><b aria-hidden="true"><Icon name="down" /></b></a>)}
        </nav>

        <section className={styles.section} aria-labelledby="problem-title">
          <SectionHeading eyebrow={t("Contexto e problema", "Context and problem")} title={t("Uma base extensa não é o mesmo que uma visão comercial", "A big dataset isn't the same as a sales overview")} id="problem-title" />
          <div className={styles.twoColumns}><div className={styles.prose}>{t(
            <><p>A base reunia pedidos, clientes, produtos, quantidade, custo, valor de venda, lucro, forma de pagamento e origem dos itens. Consultar linhas isoladas não mostrava com clareza como o resultado se distribuía.</p><p>O desafio foi organizar essas informações em uma experiência única: primeiro os indicadores principais, depois a evolução no tempo e, por fim, os rankings e detalhamentos que ajudam a explicar o desempenho.</p></>,
            <><p>The data covered orders, customers, products, quantity, cost, sale price, profit, payment method and where the items came from. Looking at individual rows didn&apos;t clearly show how the result broke down.</p><p>The challenge was to organize all of it into a single experience: first the main KPIs, then the trend over time and, finally, the rankings and details that help explain performance.</p></>,
          )}</div><aside className={styles.callout}><span>{t("Da base à pergunta", "From data to question")}</span><strong>{t("Quanto vendemos — e o que explica esse resultado?", "How much did we sell — and what explains it?")}</strong><p>{t("O painel conecta visão executiva e análise detalhada na mesma página.", "The dashboard connects the executive view and detailed analysis on the same page.")}</p></aside></div>
          <div className={styles.questionGrid}>{t(["Como o resultado evolui por mês?", "Quais produtos concentram faturamento?", "Quais clientes lideram o ranking?", "Como margem e lucro se comportam?"], ["How does the result change month to month?", "Which products bring in the most revenue?", "Which customers top the ranking?", "How are margin and profit behaving?"]).map((item) => <article key={item}><span><Icon name="help" /></span><p>{item}</p></article>)}</div>
        </section>

        <section className={styles.section} aria-labelledby="data-title">
          <SectionHeading eyebrow={t("Preparação dos dados", "Data preparation")} title={t("Uma fonte consolidada, tratada antes da análise", "One consolidated source, cleaned before analysis")} id="data-title" />
          <Pipeline steps={[{ icon: "file", label: t("Base Excel", "Excel source") }, { icon: "filter", label: "Power Query" }, { icon: "sliders", label: t("Normalização", "Normalization") }, { icon: "layers", label: t("Modelo semântico", "Semantic model") }, { icon: "code", label: t("Medidas DAX", "DAX measures") }]} />
          <div className={styles.dataCards}><article><span>Power Query</span><h3>{t("Correções controladas", "Controlled fixes")}</h3><p>{t("A consulta mantém a base original e aplica normalizações pontuais em valores de origem e pagamento.", "The query keeps the original data intact and applies targeted normalization to source and payment values.")}</p></article><article><span>{t("Confidencialidade", "Confidentiality")}</span><h3>{t("Demonstração segura", "Safe demo")}</h3><p>{t("Esta página recria a experiência com números e nomes fictícios, sem publicar os totais ou registros da fonte.", "This page recreates the experience with made-up numbers and names, without publishing the source's totals or records.")}</p></article><article><span>{t("Modelo", "Model")}</span><h3>{t("Camada de negócio", "Business layer")}</h3><p>{t("As medidas separam a lógica dos indicadores da apresentação visual do relatório.", "The measures keep the KPI logic separate from how the report looks.")}</p></article></div>
        </section>

        <section className={styles.section} aria-labelledby="metrics-title">
          <SectionHeading eyebrow={t("Indicadores", "KPIs")} title={t("Medidas que traduzem a operação comercial", "Measures that capture how sales work")} id="metrics-title" />
          <div className={styles.metricGrid}>{[["money", t("Faturamento", "Revenue")], ["card", t("Custo total", "Total cost")], ["result", t("Lucro total", "Total profit")], ["chart", t("Margem", "Margin")], ["package", t("Quantidade", "Quantity")], ["list", t("Pedidos distintos", "Distinct orders")], ["file", t("Ticket médio", "Average ticket")], ["users", t("Ranking de clientes", "Customer ranking")]].map(([icon, metric]) => <span key={icon}><b><Icon name={icon} /></b>{metric}</span>)}</div>
          <div className={styles.codeNarrative}><div><span>DAX</span><h3>{t("Cálculos separados da interface", "Calculations kept apart from the interface")}</h3><p>{t(<>Faturamento, custo e lucro partem de agregações explícitas. Margem e ticket médio usam <code>DIVIDE</code>, evitando que a regra dependa de cálculos visuais improvisados.</>, <>Revenue, cost and profit start from explicit aggregations. Margin and average ticket use <code>DIVIDE</code>, so the rule doesn&apos;t depend on improvised visual calculations.</>)}</p><p>{t("Trechos reais simplificados. Nomes e dados sensíveis não são exibidos.", "Real, simplified excerpts (measure names stay in Portuguese, as in the original). No sensitive names or data are shown.")}</p></div><DaxEditor /></div>
        </section>

        <section className={styles.section} aria-labelledby="dashboard-title">
          <SectionHeading eyebrow={t("Experiência visual", "Visual experience")} title={t("Uma página, diferentes níveis de leitura", "One page, several levels of detail")} id="dashboard-title" />
          <DashboardMockup />
          <p className={styles.mockDisclaimer}>{t("Representação demonstrativa construída em HTML/CSS. Os valores, clientes e produtos são fictícios.", "A demo version built in HTML/CSS. The values, customers and products are made up.")}</p>
          <div className={styles.readingGrid}>{t(
            [["Visão geral", "Cards destacam faturamento, custo, lucro e margem."], ["Evolução", "Gráficos mensais permitem comparar os principais valores ao longo do período."], ["Distribuição", "Origem e pagamento ajudam a entender a composição do faturamento."], ["Detalhamento", "Tabelas e rankings conectam o resultado aos produtos e clientes."]],
            [["Overview", "Cards highlight revenue, cost, profit and margin."], ["Trend", "Monthly charts make it easy to compare the main numbers over time."], ["Breakdown", "Source and payment help explain what makes up the revenue."], ["Details", "Tables and rankings tie the result back to products and customers."]],
          ).map(([title, text]) => <article key={title}><span>{title}</span><p>{text}</p></article>)}</div>
        </section>

        <section className={styles.section} aria-labelledby="decisions-title">
          <SectionHeading eyebrow={t("Filtros e decisões", "Filters and decisions")} title={t("Do indicador agregado ao recorte necessário", "From the overall KPI to the slice you need")} id="decisions-title" />
          <div className={styles.filterGrid}>{t(["Mês", "Cliente", "Produto", "Classificação", "Origem", "Pagamento", "Categoria"], ["Month", "Customer", "Product", "Class", "Source", "Payment", "Category"]).map((filter) => <span key={filter}>{filter}<b>⌄</b></span>)}</div>
          <div className={styles.twoColumns}><div className={styles.prose}><p>{t("Os filtros permitem partir da leitura geral e investigar um período, cliente, produto ou característica comercial específica. Todos os visuais permanecem na mesma página para preservar o contexto durante a análise.", "The filters let you start from the big picture and dig into a specific period, customer, product or sales attribute. Every visual stays on the same page so you never lose context while analyzing.")}</p></div><aside className={styles.callout}><span>{t("Leitura orientada", "Guided reading")}</span><strong>{t("Resumo, tendência, distribuição e detalhe", "Summary, trend, breakdown and detail")}</strong><p>{t("A hierarquia reduz a necessidade de procurar informações em páginas desconectadas.", "The hierarchy means less hunting for information across disconnected pages.")}</p></aside></div>
        </section>

        <section className={`${styles.section} ${styles.resultSection}`} aria-labelledby="result-title">
          <SectionHeading eyebrow={t("Participação e resultado", "My role and result")} title={t("Uma base comercial transformada em narrativa visual", "Sales data turned into a visual story")} id="result-title" />
          <div className={styles.roleResultGrid}><article><span>{t("Minha participação", "My role")}</span><p>{t("Preparei a base no Power Query, criei as medidas DAX e desenhei a página: visuais, ordem de leitura e filtros.", "I prepared the data in Power Query, wrote the DAX measures and designed the page: visuals, reading order and filters.")}</p></article><article><span>{t("Resultado", "Result")}</span><p>{t("Números, evolução, rankings e detalhes numa página só, que se lê de cima para baixo, sem mexer na fonte original.", "Numbers, trends, rankings and details on a single page that reads top to bottom, without touching the original source.")}</p></article></div>
          <div className={styles.outcomeGrid}>{t(["Indicadores centralizados", "Comparação mensal", "Ranking de clientes", "Análise de produtos", "Filtros comerciais", "Base preservada"], ["KPIs in one place", "Month-over-month comparison", "Customer ranking", "Product analysis", "Sales filters", "Source left untouched"]).map((item) => <span key={item}>{item}</span>)}</div>
          <div className={styles.learningBlock}><span>{t("Aprendizados", "Lessons learned")}</span><div>{t(
            [["Hierarquia antes da decoração", "A ordem dos visuais define como o resultado será interpretado."], ["Medidas precisam ser explícitas", "DAX concentra a regra e mantém os visuais consistentes."], ["Detalhe com contexto", "Rankings e tabelas funcionam melhor depois da visão geral."], ["Dado seguro também comunica", "Uma recriação fictícia preserva a experiência sem expor a fonte."]],
            [["Hierarchy before decoration", "The order of the visuals shapes how the result gets read."], ["Measures need to be explicit", "DAX holds the rule and keeps the visuals consistent."], ["Detail with context", "Rankings and tables work better after the overview."], ["Safe data still tells the story", "A made-up recreation keeps the experience without exposing the source."]],
          ).map(([title, text]) => <article key={title}><strong>{title}</strong><p>{text}</p></article>)}</div></div>
          <div className={styles.techGrid}>{["Power BI", "Power Query", "DAX", "PBIP", t("Modelo semântico", "Semantic model"), "Excel", t("Visualização de dados", "Data visualization")].map((tech) => <span key={tech}>{tech}</span>)}</div>
        </section>
      </main>
      <CaseFloatingActions sections={[
        { href: "#problem-title", label: t("Contexto e problema", "Context and problem") }, { href: "#data-title", label: t("Preparação dos dados", "Data preparation") },
        { href: "#metrics-title", label: t("Indicadores", "KPIs") }, { href: "#dashboard-title", label: t("Experiência visual", "Visual experience") },
        { href: "#decisions-title", label: t("Filtros e decisões", "Filters and decisions") }, { href: "#result-title", label: t("Resultado", "Result") },
      ]} />
      <footer className={styles.footer}><span>© {new Date().getFullYear()} Cauã · bycauãzin</span><Link href="/projetos">{t("Ver todos os projetos", "See all projects")}</Link></footer>
    </div>
  );
}
