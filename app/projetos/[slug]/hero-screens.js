import styles from "./hero-screens.module.css";

// Telas recriadas para o topo dos estudos de caso sem print real. Nomes, datas e valores são fictícios.

const links = [
  { kind: "Empresa", target: "Acme Treinamentos", date: "31/12/2026", state: "active" },
  { kind: "Tier", target: "Premium", date: "15/11/2026", state: "expired", note: "volta ao nível Padrão" },
  { kind: "Turma", target: "Turma 2026.2", date: "20/12/2026", state: "active" },
  { kind: "Módulo", target: "Excel avançado", date: "30/11/2026", state: "expired" },
];

export function ExpirationScreen() {
  return (
    <div className={styles.screen} role="img" aria-label="Tela recriada do cadastro de um aluno: quatro vínculos, cada um com a sua data de expiração; dois vencidos aparecem na simulação">
      <div className={styles.screenHead}>
        <span className={styles.avatar} aria-hidden="true">AS</span>
        <div><strong>Ana Souza</strong><small>Matrícula 10245 · cadastro ativo</small></div>
        <span className={`${styles.pill} ${styles.pillOk}`}>Aluna ativa</span>
      </div>

      <p className={styles.caption}>Vínculos e validade</p>
      <ul className={styles.links}>
        {links.map((link) => (
          <li key={link.kind} className={link.state === "expired" ? styles.expired : ""}>
            <span className={styles.kind}>{link.kind}</span>
            <span className={styles.target}>{link.target}{link.note && <small>{link.note}</small>}</span>
            <span className={styles.date}>{link.date}</span>
            <span className={`${styles.pill} ${link.state === "expired" ? styles.pillOff : styles.pillOk}`}>{link.state === "expired" ? "Vencido" : "Ativo"}</span>
          </li>
        ))}
      </ul>

      <div className={styles.previewBar}>
        <span><b aria-hidden="true" />Simulação: 2 vínculos vencidos, nada foi alterado</span>
        <span className={styles.button}>Aplicar</span>
      </div>
    </div>
  );
}

const columns = ["A", "B", "C", "D", "E"];
const header = ["Aluno", "Curso", "Progresso", "Acesso", "Situação"];
const rows = [
  ["Ana Souza", "Excel avançado", "82%", "03/12", "Em dia"],
  ["Bruno Lima", "Power BI", "45%", "28/11", "Atenção"],
  ["Carla Dias", "Python", "100%", "02/12", "Concluído"],
  ["Diego Alves", "SQL", "12%", "14/11", "Parado"],
  ["Elisa Rocha", "JavaScript", "67%", "03/12", "Em dia"],
  ["Fábio Nunes", "Excel avançado", "91%", "01/12", "Em dia"],
];
const situation = { "Em dia": styles.good, Concluído: styles.good, Atenção: styles.warn, Parado: styles.bad };

export function WorkbookScreen() {
  return (
    <div className={`${styles.screen} ${styles.sheet}`} role="img" aria-label="Planilha recriada com dados fictícios de alunos e cursos, gerada pela rotina e publicada no SharePoint">
      <div className={styles.sheetTitle}>
        <b aria-hidden="true">X</b>
        <span>dados_consolidados.xlsx</span>
        <span className={`${styles.pill} ${styles.pillOk}`}>Publicado às 08:00</span>
      </div>
      <div className={styles.formula}><i>fx</i><span>=SEERRO(PROCV(A2;relações!A:D;4;0);&quot;-&quot;)</span></div>

      <div className={styles.grid}>
        <span className={styles.corner} />
        {columns.map((column) => <span className={styles.colHead} key={column}>{column}</span>)}
        <span className={styles.rowHead}>1</span>
        {header.map((cell) => <span className={styles.headCell} key={cell}>{cell}</span>)}
        {rows.map((row, index) => (
          <Row key={row[0]} number={index + 2} row={row} />
        ))}
      </div>

      <div className={styles.tabs}>
        <span className={styles.tabActive}>alunos</span><span>cursos</span><span>relações</span><span>auxiliar</span>
      </div>
    </div>
  );
}

function Row({ number, row }) {
  return (
    <>
      <span className={styles.rowHead}>{number}</span>
      {row.map((cell, index) => (
        <span className={index === 4 ? `${styles.cell} ${situation[cell]}` : styles.cell} key={index}>
          {index === 2 ? <><i style={{ width: cell }} aria-hidden="true" />{cell}</> : cell}
        </span>
      ))}
    </>
  );
}
