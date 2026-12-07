"use client";

import { useLang, useSetLang } from "./use-lang";
import styles from "./lang-toggle.module.css";

// Seletor PT | EN do cabeçalho (home, /projetos e estudos de caso). A troca vem com o círculo do tema.
export default function LangToggle({ className = "" }) {
  const lang = useLang();
  const setLang = useSetLang();

  return (
    <div className={`${styles.toggle} ${className}`} role="group" aria-label={lang === "en" ? "Language" : "Idioma"}>
      <span className={styles.thumb} data-lang={lang} aria-hidden="true" />
      <button type="button" lang="pt-BR" aria-pressed={lang === "pt"} title="Ver em português" onClick={(event) => setLang("pt", event)}>PT</button>
      <button type="button" lang="en" aria-pressed={lang === "en"} title="View in English" onClick={(event) => setLang("en", event)}>EN</button>
    </div>
  );
}
