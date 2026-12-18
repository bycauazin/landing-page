"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { getProject } from "../data/projects";
import { localizeProject } from "../data/projects-i18n";
import { useLang } from "./use-lang";

// Título da aba em cada idioma (os metadados exportados, em português, seguem os mesmos textos).
function titleFor(pathname, lang) {
  const en = lang === "en";
  const path = pathname.replace(/\/$/, "") || "/";
  // o português é o mesmo SITE_TITLE de app/layout.js
  if (path === "/") return en ? "Cauã | Websites, systems and programming lessons in Rio de Janeiro" : "Cauã | Sites, sistemas e aulas de programação no Rio de Janeiro";
  if (path === "/projetos") return en ? "My projects | Cauã" : "Meus projetos | Cauã";
  const slug = path.match(/^\/projetos\/([^/]+)$/)?.[1];
  const project = slug && localizeProject(getProject(slug), lang);
  return project ? `${project.title} | Cauã` : null;
}

/**
 * Fica no layout: mostra a página quando os textos já estão no idioma certo
 * (tira data-lang-pending) e troca o título da aba junto com o idioma.
 */
export default function LangSync() {
  const lang = useLang();
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (root.dataset.lang === lang) root.removeAttribute("data-lang-pending");
    root.lang = lang === "en" ? "en" : "pt-BR";
  }, [lang]);

  useEffect(() => {
    const title = titleFor(pathname, lang);
    if (!title) return undefined;
    const apply = () => { if (document.title !== title) document.title = title; };
    apply();
    // o Next escreve o título dos metadados (em português) depois da hidratação e ao navegar:
    // quando o <title> muda, vale de novo o do idioma
    const observer = new MutationObserver(apply);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [lang, pathname]);

  return null;
}
