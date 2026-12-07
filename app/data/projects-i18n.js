"use client";

import { useMemo } from "react";
import { useLang } from "../i18n/use-lang";
import { categoryLabelsEn, projectsEn, statusLabelsEn } from "./projects-en";
import { categoryLabels, getProject, projects, statusLabels } from "./projects";

// Junta o projeto em português com os textos em inglês (projects-en.js), campo a campo.
// Listas casam pela posição; o que faltar no inglês fica como no original.
function merge(base, over) {
  if (over === undefined || over === null) return base;
  if (Array.isArray(base)) return base.map((item, index) => merge(item, over[index]));
  if (base && typeof base === "object" && typeof over === "object") {
    const out = { ...base };
    Object.keys(over).forEach((key) => { out[key] = merge(base[key], over[key]); });
    return out;
  }
  return over;
}

export function localizeProject(project, lang) {
  if (!project || lang !== "en") return project;
  return merge(project, projectsEn[project.slug]);
}

const localized = { pt: projects, en: projects.map((project) => localizeProject(project, "en")) };
const labels = {
  pt: { categoryLabels, statusLabels },
  en: { categoryLabels: categoryLabelsEn, statusLabels: statusLabelsEn },
};

/** Todos os projetos no idioma atual (mesma ordem de projects.js). */
export function useProjects() {
  return localized[useLang()];
}

/** Um projeto pelo slug, no idioma atual. */
export function useProject(slug) {
  const lang = useLang();
  return useMemo(() => localizeProject(getProject(slug), lang), [slug, lang]);
}

/** Nomes das categorias e dos status no idioma atual. */
export function useProjectLabels() {
  return labels[useLang()];
}
