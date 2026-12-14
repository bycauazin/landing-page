"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { technologies, technologyFilters } from "../data/projects";
import { useProjectLabels, useProjects } from "../data/projects-i18n";
import { L, useT } from "../i18n/use-lang";
import TechnologyIcon from "./technology-icon";
import styles from "../page.module.css";

function TechnologyGroup({ technologyIds }) {
  const t = useT();
  return (
    <div className={styles.technologyGroup} data-count={technologyIds.length} aria-label={`${t("Tecnologias utilizadas", "Technologies used")}: ${technologyIds.map((id) => technologies[id].label).join(", ")}`}>
      {technologyIds.map((technologyId) => (
        <TechnologyIcon className={styles.technologyIcon} technology={technologyId} size="lg" key={technologyId} />
      ))}
    </div>
  );
}

const portfolioSections = [
  {
    id: "projetos",
    title: L("Projetos", "Projects"),
    description: L("Projetos autorais, automações, integrações, dashboards e soluções de dados.", "Personal projects, automations, integrations, dashboards and data solutions."),
  },
  {
    id: "evolucoes-produto",
    title: L("Evoluções de Produtos", "Product Improvements"),
    description: L("Funcionalidades e melhorias desenvolvidas para sistemas existentes.", "Features and improvements built for existing systems."),
  },
];

export default function ProjectExplorer({ featuredOnly = false, showFilters = true }) {
  const t = useT();
  const projects = useProjects();
  const { categoryLabels, statusLabels } = useProjectLabels();
  const [activeTechnology, setActiveTechnology] = useState("todos");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const filterControlsRef = useRef(null);
  const filterButtonRef = useRef(null);
  const visibleProjects = featuredOnly
    ? projects
      .filter((project) => project.featured)
      // Ordem escolhida a dedo em featuredOrder (quatro destaques).
      .sort((a, b) => a.featuredOrder - b.featuredOrder)
      .slice(0, 4)
    : activeTechnology === "todos"
      ? projects
      : projects.filter((project) => project.technologies.includes(activeTechnology));
  const visibleSections = featuredOnly
    ? [{ id: "destaques", projects: visibleProjects }]
    : portfolioSections
      .map((section) => ({
        ...section,
        projects: visibleProjects.filter((project) => (project.portfolioSection ?? "projetos") === section.id),
      }))
      .filter((section) => section.projects.length > 0);

  useEffect(() => {
    if (!filtersOpen) return undefined;

    function closeOnOutsideClick(event) {
      if (!filterControlsRef.current?.contains(event.target)) setFiltersOpen(false);
    }

    function closeOnEscape(event) {
      if (event.key === "Escape") {
        setFiltersOpen(false);
        filterButtonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [filtersOpen]);

  function getTechnologyCount(technologyId) {
    if (technologyId === "todos") return projects.length;
    return projects.filter((project) => project.technologies.includes(technologyId)).length;
  }

  return (
    <>
      {showFilters && (
        <div className={styles.filterControls} ref={filterControlsRef} aria-label={t("Filtrar projetos por tecnologia", "Filter projects by technology")}>
          <button
            className={`${styles.allProjectsFilter} ${activeTechnology === "todos" ? styles.activeFilter : ""}`}
            type="button"
            aria-pressed={activeTechnology === "todos"}
            onClick={() => { setActiveTechnology("todos"); setFiltersOpen(false); }}
          >
            {t("Todos", "All")} <span className={styles.filterCount}>{projects.length}</span>
          </button>
          <div className={styles.filterPopoverWrap}>
            <button
              className={`${styles.filterToggle} ${activeTechnology !== "todos" ? styles.activeFilter : ""}`}
              ref={filterButtonRef}
              type="button"
              aria-label={`${t("Filtrar projetos por tecnologia", "Filter projects by technology")}${activeTechnology === "todos" ? "" : `. ${t("Filtro atual", "Current filter")}: ${technologies[activeTechnology].label}`}`}
              aria-pressed={activeTechnology !== "todos"}
              aria-expanded={filtersOpen}
              aria-controls="technology-filter-options"
              onClick={() => setFiltersOpen((open) => !open)}
            >
              {t("Filtrar", "Filter")} <span className={styles.filterCount} aria-hidden="true">{filtersOpen ? "−" : "+"}</span>
            </button>
            {filtersOpen && (
              <div className={styles.filterPopover} id="technology-filter-options">
                {technologyFilters.map((technology) => (
                  <button
                    className={activeTechnology === technology.id ? styles.activeFilter : ""}
                    key={technology.id}
                    type="button"
                    aria-pressed={activeTechnology === technology.id}
                    onClick={() => { setActiveTechnology(technology.id); setFiltersOpen(false); }}
                  >
                    <TechnologyIcon technology={technology.id} size="sm" showLabel />
                    <span className={styles.filterCount}>{getTechnologyCount(technology.id)}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <div className={styles.filterResults} key={featuredOnly ? "featured" : activeTechnology} aria-live={showFilters ? "polite" : undefined}>
        {visibleSections.map((section) => (
          <section className={styles.projectGroup} aria-labelledby={featuredOnly ? undefined : `portfolio-section-${section.id}`} key={section.id}>
            {!featuredOnly && (
              <div className={styles.projectGroupHeader}>
                <h2 id={`portfolio-section-${section.id}`}>{t(section.title)}</h2>
                <p>{t(section.description)}</p>
              </div>
            )}
            <div className={styles.caseList}>
              {section.projects.map((project, position) => (
                <Link className={styles.caseItem} data-motion-project="" href={`/projetos/${project.slug}`} aria-label={`${project.title}. ${t("Ver página do projeto.", "See the project page.")}`} key={project.slug}>
                  {project.image ? (
                    // A print of the live site in place of the technology icons (they stay as tags below).
                    <figure className={styles.caseShot}>
                      <Image src={project.image} alt={`${t("Tela do", "Screenshot of")} ${project.title}`} width={1280} height={800} sizes="(max-width: 760px) 100vw, (min-width: 1875px) 300px, (min-width: 1600px) 16vw, (min-width: 1360px) 26vw, 290px" />
                      <span className={styles.caseShotCta}>{t("Ver o projeto", "See the project")} →</span>
                    </figure>
                  ) : (
                    <TechnologyGroup technologyIds={project.technologies} />
                  )}
                  <div className={styles.caseContent}>
                    <div className={styles.projectMeta}>
                      <p className={styles.caseType}>{categoryLabels[project.category]}</p>
                      <span className={`${styles.projectStatus} ${project.status === "em-desenvolvimento" ? styles.developmentStatus : ""}`}>{statusLabels[project.status]}</span>
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className={styles.tags}>{project.technologies.map((technologyId) => <span key={technologyId}>{technologies[technologyId].label}</span>)}</div>
                  </div>
                  <span className={styles.caseArrow} aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
