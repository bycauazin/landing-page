"use client";

import Link from "next/link";
import ProjectExplorer from "./project-explorer";
import ProjectsMotion from "./projects-motion";
import RevealText from "./reveal-text";
import homeStyles from "../page.module.css";
import styles from "../projetos/projects.module.css";
import BrandLogo from "./brand-logo";
import BrandName from "./brand-name";
import HeroCircuitField from "./hero-circuit-field";
import MobileMenu from "./mobile-menu";
import NavMorph from "./nav-morph";
import SnapCursor from "./snap-cursor";
import CaseRail from "../projetos/[slug]/case-rail";
import { useLightMode } from "./use-theme";
import LangToggle from "../i18n/lang-toggle";
import { L, useT } from "../i18n/use-lang";

const mobileLinks = [
  { href: "/", label: L("Início", "Home") },
  { href: "/projetos", label: L("Projetos", "Projects"), current: true },
  { href: "/#sobre", label: L("Sobre", "About") },
];

export default function ProjectsPage() {
  const [lightMode, toggleTheme] = useLightMode();
  const t = useT();
  const themeLabel = lightMode ? t("Ativar tema escuro", "Switch to dark theme") : t("Ativar tema claro", "Switch to light theme");

  return (
    <div className={`${homeStyles.page} ${lightMode ? homeStyles.light : ""}`} data-projects-motion="">
      <NavMorph />
      {/* Igual à home: só a varredura entre as seções na rolagem. O circuito que seguia o mouse
          pela página inteira atrapalhava a leitura dos cartões e saiu daqui. */}
      <HeroCircuitField className={homeStyles.pageField} variant="sweep" light={lightMode} />
      <SnapCursor />
      <ProjectsMotion />
      <CaseRail fitSelector="#catalogo" controlsCaseActions={false} />
      <header className={homeStyles.header}>
        <Link className={homeStyles.brand} href="/" aria-label={t("Voltar ao início", "Back to home")}><BrandLogo className={homeStyles.brandMark} size={50} /><BrandName /></Link>
        <nav className={homeStyles.nav} aria-label={t("Navegação principal", "Main navigation")}><Link href="/projetos" aria-current="page">{t("Projetos", "Projects")}</Link><Link href="/#sobre">{t("Sobre", "About")}</Link></nav>
        <div className={homeStyles.headerActions}>
          <LangToggle />
          <button className={homeStyles.themeToggle} type="button" onClick={toggleTheme} aria-label={themeLabel} title={themeLabel}><span aria-hidden="true">{lightMode ? "☾" : "☼"}</span></button>
          <Link className={homeStyles.headerCta} href="/#contato">{t("Vamos conversar", "Let's talk")} <span aria-hidden="true">↗</span></Link>
          <MobileMenu links={mobileLinks.map((link) => ({ ...link, label: t(link.label) }))} />
        </div>
      </header>

      <main>
        <section className={styles.projectsHero} aria-labelledby="projects-title">
          <p className={homeStyles.kicker}>{t("Portfólio", "Portfolio")}</p>
          <RevealText as="h1" id="projects-title" label={t("Meus projetos", "My projects")} lines={[t(<span key="mine">Meus <em>projetos</em></span>, <span key="mine">My <em>projects</em></span>)]} />
          <p>{t("Soluções desenvolvidas com diferentes tecnologias, integrações e ferramentas.", "Solutions built with different technologies, integrations and tools.")}</p>
          <span>{t("Filtre os projetos pelas tecnologias utilizadas.", "Filter the projects by the technologies used.")}</span>
        </section>

        <section className={styles.catalogSection} id="catalogo" aria-label={t("Lista de projetos", "Project list")} data-rail={t("Lista de projetos", "Project list")} data-rail-icon="folder" data-circuit-sweep="0">
          <ProjectExplorer />
        </section>
      </main>

      <footer className={homeStyles.footer}>
        <span>© {new Date().getFullYear()} Cauã · bycauãzin</span>
        <div className={homeStyles.socials} aria-label={t("Redes sociais", "Social media")}><a href="https://github.com/bycauazin" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/caua-costa-santana/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://www.instagram.com/bycauazin/" target="_blank" rel="noreferrer">Instagram</a></div>
        <span>{t("feito com Next.js", "made with Next.js")}</span>
      </footer>
    </div>
  );
}
