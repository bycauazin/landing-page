"use client";

import { useT } from "../../i18n/use-lang";
import styles from "./case-floating-actions.module.css";

export default function CaseFloatingActions({ sections }) {
  const t = useT();
  return (
    <aside className={styles.actions} aria-label={t("Navegação rápida do estudo de caso", "Case study quick navigation")}>
      <details className={styles.topics}>
        <summary aria-label={t("Abrir tópicos do estudo de caso", "Open case study topics")}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 6h11M8 12h11M8 18h11M4 6h.01M4 12h.01M4 18h.01" /></svg>
          <span>{t("Tópicos", "Topics")}</span>
        </summary>
        <nav aria-label={t("Tópicos do estudo de caso", "Case study topics")}>
          <strong>{t("Nesta página", "On this page")}</strong>
          {sections.map(({ href, label }, index) => (
            <a href={href} key={href}><span>{String(index + 1).padStart(2, "0")}</span>{t(label)}</a>
          ))}
        </nav>
      </details>
      <a className={styles.top} href="#top" aria-label={t("Voltar ao topo", "Back to top")} title={t("Voltar ao topo", "Back to top")}>
        <span aria-hidden="true">↑</span>
        <small>{t("Topo", "Top")}</small>
      </a>
    </aside>
  );
}
