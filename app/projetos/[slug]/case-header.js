"use client";

import Link from "next/link";
import BrandLogo from "../../components/brand-logo";
import BrandName from "../../components/brand-name";
import { useLightMode } from "../../components/use-theme";
import LangToggle from "../../i18n/lang-toggle";
import { useT } from "../../i18n/use-lang";
import chrome from "./case-chrome.module.css";

/**
 * Cabeçalho de todas as páginas de projeto: logo (volta para os destaques da home),
 * "Todos os projetos" e o botão de tema, o mesmo da home (a escolha vale no site inteiro).
 * `styles` é o CSS Module da página, para cada estudo de caso manter o seu header.
 */
export default function CaseHeader({ styles }) {
  const [lightMode, toggleTheme] = useLightMode();
  const t = useT();
  const label = lightMode ? t("Ativar tema escuro", "Switch to dark theme") : t("Ativar tema claro", "Switch to light theme");

  return (
    <header className={styles.header}>
      <Link className={`${styles.brand} ${chrome.brand}`} href="/#projetos" aria-label={t("Voltar ao início", "Back to home")}><BrandLogo className={chrome.brandMark} size={44} /><BrandName /></Link>
      <div className={chrome.headerActions}>
        <Link className={styles.backLink} href="/projetos">← {t("Todos os projetos", "All projects")}</Link>
        <LangToggle />
        <button className={chrome.themeToggle} type="button" onClick={toggleTheme} aria-label={label} title={label}>
          <span aria-hidden="true">{lightMode ? "☾" : "☼"}</span>
        </button>
      </div>
    </header>
  );
}
