"use client";

import Image from "next/image";
import Link from "next/link";
import { siInstagram } from "simple-icons";
import { useState } from "react";
import FeaturedStack from "./components/featured-stack";
import HeroNotebook from "./components/hero-notebook";
import ProjectRing from "./components/project-ring";
import HomeMotion from "./components/home-motion";
import RevealText from "./components/reveal-text";
import { HomeFaq, HomeProcess, HomeProof } from "./home-sections";
import NavMorph from "./components/nav-morph";
import ScrubWords from "./components/scrub-words";
import SocialVideo from "./components/social-video";
import TechnologyIcon from "./components/technology-icon";
import WhatsAppIcon from "./components/whatsapp-icon";
import cards from "./detail-cards.module.css";
import styles from "./page.module.css";
import BrandLogo from "./components/brand-logo";
import BrandName from "./components/brand-name";
import HeroCircuitField from "./components/hero-circuit-field";
import SnapCursor from "./components/snap-cursor";
import MobileMenu from "./components/mobile-menu";
import { useLightMode } from "./components/use-theme";
import LangToggle from "./i18n/lang-toggle";
import { L, useT } from "./i18n/use-lang";
import PrivateLessons from "./private-lessons";
import CaseRail from "./projetos/[slug]/case-rail";

const whatsappUrl = "https://wa.me/5521988120757";

const mobileLinks = [
  { href: "#projetos", label: L("Projetos", "Projects") },
  { href: "#aulas", label: L("Aulas", "Lessons") },
  { href: "#sobre", label: L("Sobre", "About") },
  { href: "/projetos", label: L("Todos os projetos", "All projects") },
];

const services = [
  { number: "01", icon: "development", title: L("Desenvolvimento web", "Web development"), description: L("Sites, landing pages e apps com React, Next.js e Node.", "Websites, landing pages and apps with React, Next.js and Node.") },
  { number: "02", icon: "automation", title: L("Automação e integração", "Automation & integration"), description: L("Power Automate e APIs para cortar tarefas manuais.", "Power Automate and APIs to cut out manual work.") },
  { number: "03", icon: "data", title: L("Dados e dashboards", "Data & dashboards"), description: L("Power BI e dados organizados para acompanhar o que importa.", "Power BI and well-organized data to keep an eye on what matters.") },
];

// Ícones da faixa "o que eu faço": traço simples em currentColor (segue a cor de destaque do tema).
const skillIcons = {
  development: <><path d="m8 7-5 5 5 5" /><path d="m16 7 5 5-5 5" /><path d="m13.5 4-3 16" /></>,
  automation: <><rect x="3" y="3" width="7" height="7" rx="2" /><rect x="14" y="14" width="7" height="7" rx="2" /><path d="M6.5 10v3a3.5 3.5 0 0 0 3.5 3.5h4" /><path d="m12 14.5 2 2-2 2" /></>,
  data: <><path d="M3 20h18" /><path d="M6.5 16v-3" /><path d="M11 16V9" /><path d="M15.5 16v-5" /><path d="M20 16V5" /></>,
};

const technologyGroups = [
  { id: "web", title: L("Desenvolvimento web", "Web development"), items: ["html", "css", "javascript", "react", "nextjs", "nodejs"] },
  { id: "data", title: L("Dados e dashboards", "Data & dashboards"), items: ["python", "postgresql", "power-bi", "excel"] },
  { id: "automation", title: L("Automação e Microsoft 365", "Automation & Microsoft 365"), items: ["power-automate", "sharepoint"] },
];
const homepageTechnologies = technologyGroups.flatMap((group) => group.items);

export default function Home() {
  const [lightMode, toggleTheme] = useLightMode();
  const [showAllTech, setShowAllTech] = useState(false);
  const t = useT();
  const themeLabel = lightMode ? t("Ativar tema escuro", "Switch to dark theme") : t("Ativar tema claro", "Switch to light theme");
  const links = mobileLinks.map((link) => ({ ...link, label: t(link.label) }));

  return (
    <div className={`${styles.page} ${lightMode ? styles.light : ""}`} data-home-motion="">
      <HomeMotion />
      <NavMorph />
      {/* notebook 3D: sai do lugar da foto e passeia pela página ao rolar (Tecnologias, Projetos, Aulas) (sem WebGL, fica a foto) */}
      <HeroNotebook anchorSelector={`[data-notebook-hero], .${styles.heroVisual}`} dockSelector="[data-notebook-dock]" />
      {/* a varredura entre as seções na rolagem (sem o circuito do mouse, que fica só no hero) */}
      <HeroCircuitField className={styles.pageField} variant="sweep" light={lightMode} />
      {/* cursor "encaixe" na página inteira, junto com o "circuito vivo" do hero */}
      <SnapCursor />
      <CaseRail fitSelector="#projetos" controlsCaseActions={false} />
      <header className={styles.header}>
        <a className={styles.brand} href="#inicio" aria-label={t("Voltar ao início", "Back to top")}><BrandLogo className={styles.brandMark} size={50} /><BrandName /></a>
        <nav className={styles.nav} aria-label={t("Navegação principal", "Main navigation")}><a href="#projetos">{t("Projetos", "Projects")}</a><a href="#aulas">{t("Aulas", "Lessons")}</a><a href="#sobre">{t("Sobre", "About")}</a></nav>
        <div className={styles.headerActions}><LangToggle /><button className={styles.themeToggle} type="button" onClick={toggleTheme} aria-label={themeLabel} title={themeLabel}><span aria-hidden="true">{lightMode ? "☾" : "☼"}</span></button><a className={styles.headerCta} href="#contato">{t("Vamos conversar", "Let's talk")} <span aria-hidden="true">↗</span></a><MobileMenu links={links} /></div>
      </header>

      <main>
        <section className={styles.hero} id="inicio" aria-labelledby="hero-title">
          <HeroCircuitField className={styles.heroField} light={lightMode} />
          <div className={styles.heroGlow} aria-hidden="true" />
          {/* topo em dois cantos: em cima à esquerda o título e os botões, embaixo à direita a frase das aulas; o notebook 3D fica no meio */}
          <div className={styles.heroCopy}>
            <div className={styles.heroTop}>
              <p className={styles.eyebrow}><span /> Cauã, {t("desenvolvedor e professor", "developer and teacher")}</p>
              {/* letra por letra com SplitText (home-motion.js) */}
              <h1 id="hero-title" className={styles.heroDisplay} aria-label={t("Desenvolvo sistemas e automatizo processos.", "I build systems and automate processes.")}>
                <span className={styles.heroLine} data-hero-line="" aria-hidden="true">{t("Desenvolvo", "I build")}</span>
                <span className={styles.heroLine} data-hero-line="" aria-hidden="true">{t("sistemas e", "systems and")}</span>
                <span className={styles.heroLine} data-hero-line="" aria-hidden="true">{t("automatizo", "automate")}</span>
                <span className={styles.heroLine} data-hero-line="" aria-hidden="true">{t("processos.", "processes.")}</span>
              </h1>
              <p className={styles.heroText}>{t("Sistemas web, automações e painéis de dados. Um deles cuida do caixa de uma barbearia todo dia.", "Web systems, automations and data dashboards. One of them runs a barbershop's till every day.")}</p>
              <span className={styles.notebookHeroSlot} data-notebook-hero="" aria-hidden="true" />
              <div className={styles.heroActions}><a className={styles.buttonPrimary} href={whatsappUrl} target="_blank" rel="noreferrer"><WhatsAppIcon size={18} /> {t("Chamar no WhatsApp", "Message me on WhatsApp")}</a><a className={styles.textLink} href="#projetos">{t("Ver projetos", "See projects")} <span aria-hidden="true">↓</span></a></div>
            </div>
            <div className={styles.heroBottom}>
              <p className={styles.heroStatement} aria-label={t("Ensino na prática.", "I teach hands-on.")}>
                <span className={styles.heroLine} data-hero-line="" aria-hidden="true">{t("Ensino na", "I teach")}</span>
                <span className={`${styles.heroLine} ${styles.heroLineAccent}`} data-hero-line="" aria-hidden="true">{t("prática.", "hands-on.")}</span>
              </p>
              <p className={styles.heroNote}>{t("Aulas particulares de programação e análise de dados, com um projeto de verdade sendo montado desde a primeira aula.", "Private lessons in programming and data analysis, building a real project from the very first class.")}</p>
            </div>
          </div>
          <div className={styles.heroVisual} aria-label={t("Foto de perfil de Cauã", "Profile photo of Cauã")}><div className={styles.visualGrid} aria-hidden="true" /><div className={styles.heroCircuit} aria-hidden="true"><span /><span /><span /></div><div className={styles.avatarFrame}><Image className={styles.profileImage} src="/foto-perfil.jpg" alt={t("Cauã usando fones de ouvido", "Cauã wearing headphones")} fill preload sizes="(max-width: 760px) 300px, 360px" /></div></div>
        </section>
        <div className={styles.heroProofWrap}><HomeProof /></div>

        <section className={styles.techSection} aria-labelledby="tech-title" data-rail={t("Tecnologias", "Technologies")} data-rail-icon="code" data-circuit-sweep="0">
          <div className={styles.techHeading}><div><p className={styles.kicker} data-motion-tech-label="">{t("Ferramentas do dia a dia", "Everyday tools")}</p><RevealText id="tech-title" label={t("O que eu uso para tirar ideias do papel.", "What I use to get ideas off the ground.")} lines={t(["O que eu uso para", <span key="paper">tirar ideias do <em>papel.</em></span>], ["What I use to", <span key="paper">get ideas off the <em>ground.</em></span>])} /></div><span className={styles.notebookDock} data-notebook-dock="" aria-hidden="true" /><button className={styles.techToggle} type="button" aria-expanded={showAllTech} aria-controls="tech-list" onClick={() => setShowAllTech(!showAllTech)}>{showAllTech ? t("Voltar ao carrossel", "Back to carousel") : `${t("Mostrar tudo", "Show all")} (${homepageTechnologies.length})`}<span aria-hidden="true">{showAllTech ? "↺" : "↓"}</span></button></div>
          <div id="tech-list">
            {showAllTech ? (
              <div className={styles.techGrid}>{technologyGroups.map((group, groupIndex) => <div className={styles.techCategory} key={group.id}><h3>{t(group.title)}</h3><div className={styles.techCategoryItems}>{group.items.map((technology, index) => <span className={styles.techAppear} style={{ "--i": groupIndex * 3 + index }} key={technology}><TechnologyIcon className={styles.techItem} technology={technology} size="sm" showLabel /></span>)}</div></div>)}</div>
            ) : (
              <div className={styles.techCarousel}><div className={styles.techTrack}>{[0, 1].map((copy) => <div className={styles.techGroup} aria-hidden={copy === 1 ? true : undefined} key={copy}>{homepageTechnologies.map((technology) => <span data-motion-tech="" key={technology}><TechnologyIcon className={styles.techItem} technology={technology} size="sm" showLabel /></span>)}</div>)}</div></div>
            )}
          </div>
          <ul className={`${cards.list} ${styles.skillStrip}`} id="servicos" aria-label={t("O que eu faço", "What I do")}>
            {services.map((service) => (
              <li className={cards.card} data-motion-skill="" key={service.number}>
                <span className={cards.icon} aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    {skillIcons[service.icon]}
                  </svg>
                </span>
                <div>
                  <h3>{t(service.title)}</h3>
                  <p>{t(service.description)}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.casesSection} id="projetos" data-circuit-sweep="0" aria-labelledby="cases-title" data-rail={t("Projetos", "Projects")} data-rail-icon="folder">{/* título fixo no alto enquanto os 4 destaques empilham por baixo; o notebook 3D fica parado nele */}<div className={styles.featuredPin}><div className={styles.sectionHeading} data-motion-project-intro=""><div><RevealText id="cases-title" label={t("Projetos em destaque", "Featured projects")} lines={t(["Projetos em", <em key="featured">destaque</em>], ["Featured", <em key="featured">projects</em>])} /><p className={styles.sectionSubtitle}>{t("Desenvolvimento web, automação e dados, na prática.", "Web development, automation and data, put to work.")}</p></div><span className={`${styles.notebookDock} ${styles.notebookDockPin}`} data-notebook-dock="" aria-hidden="true" /></div>
          <FeaturedStack /></div>
          <ProjectRing />
          <div className={styles.projectsCtaWrap} data-motion-project-cta=""><Link className={styles.buttonPrimary} href="/projetos">{t("Acessar meus projetos", "See all my projects")} <span aria-hidden="true">→</span></Link></div></section>

        <HomeProcess />

        <PrivateLessons />

        <section className={styles.aboutSection} id="sobre" data-circuit-sweep="0" aria-labelledby="about-title" data-rail={t("Sobre mim", "About me")} data-rail-icon="user"><div className={styles.socialPost} data-motion-social-post=""><div className={styles.socialPostHeader}><Image className={styles.instagramLogo} src="/foto-perfil.jpg" alt="Cauã" width={20} height={20} /><strong>bycauãzin</strong><a className={styles.instagramBadge} href="https://www.instagram.com/bycauazin/" target="_blank" rel="noreferrer" aria-label={t("Ver @bycauazin no Instagram", "See @bycauazin on Instagram")} title={t("Ver no Instagram", "See on Instagram")}><svg viewBox="0 0 24 24" aria-hidden="true"><defs><radialGradient id="ig-gradient" cx="30%" cy="107%" r="150%"><stop offset="0" stopColor="#fdf497" /><stop offset="0.05" stopColor="#fdf497" /><stop offset="0.45" stopColor="#fd5949" /><stop offset="0.6" stopColor="#d6249f" /><stop offset="0.9" stopColor="#285AEB" /></radialGradient></defs><path fill="url(#ig-gradient)" d={siInstagram.path} /></svg><span>Instagram</span></a></div><div className={styles.socialMedia}><SocialVideo /></div><div className={styles.socialPostFooter}><div className={styles.postActions} aria-label={t("Ações da publicação", "Post actions")}><span>♡</span><span>◯</span><span>➤</span></div><span className={styles.postLabel}>{t("Reels no Instagram", "Instagram Reels · in Portuguese")}</span></div></div><div className={styles.aboutCopy} data-motion-about-copy=""><p className={styles.kicker}>{t("Sobre mim", "About me")}</p><RevealText id="about-title" label={t("Professor, dev e agoniado.", "Teacher, dev and restless.")} lines={t(["Professor, dev", <span key="restless">e <em>agoniado</em>.</span>], ["Teacher, dev", <span key="restless">and <em>restless</em>.</span>])} /><ScrubWords className={styles.aboutLead} text={t("Eu sou o Cauã, agoniado de carteirinha: se uma tarefa se repete três vezes, eu já estou pensando em como automatizar.", "I'm Cauã, restless to the core: if a task repeats three times, I'm already working out how to automate it.")} />{t(<><p><strong>Como dev</strong>, crio sistemas web, automações e dashboards com React, Next.js, Node.js, PostgreSQL, Python, Power Automate e Power BI. Começo pelo problema e só depois escolho a ferramenta.</p><p><strong>Como professor</strong>, já coordenei uma escola de cursos. Hoje dou aulas particulares de programação e análise de dados, com exercícios e projetos feitos na aula.</p><p>No Instagram, mostro o lado engraçado (e real) da vida de quem programa.</p></>, <><p><strong>As a dev</strong>, I build web systems, automations and dashboards with React, Next.js, Node.js, PostgreSQL, Python, Power Automate and Power BI. I start with the problem and only then pick the tool.</p><p><strong>As a teacher</strong>, I used to coordinate a training school. Today I give private lessons in programming and data analysis, with exercises and projects built in class.</p><p>On Instagram, I show the funny (and real) side of life as a programmer, in Portuguese.</p></>)}</div></section>

        <HomeFaq />

        <section className={styles.contactSection} id="contato" data-motion-contact="" aria-labelledby="contact-title" data-rail={t("Contato", "Contact")} data-rail-icon="phone"><span className={styles.contactAura} aria-hidden="true" /><p className={styles.kicker}>{t("Tem um desafio?", "Got a challenge?")}</p><RevealText id="contact-title" label={t("Se repete três vezes, me chama.", "If it repeats three times, call me.")} lines={t(["Se repete três vezes,", <em key="call">me chama.</em>], ["If it repeats three times,", <em key="call">call me.</em>])} /><p>{t("Você explica o problema com as suas palavras. Eu digo como resolveria, quanto tempo leva e quanto custa.", "Explain the problem in your own words. I'll tell you how I'd solve it, how long it takes and what it costs.")}</p><a className={styles.contactButton} href={whatsappUrl} target="_blank" rel="noreferrer"><WhatsAppIcon size={21} /> {t("Chamar no WhatsApp", "Message me on WhatsApp")}</a><p className={styles.contactSocials}>{t("Ou me acha no", "Or find me on")} <a href="https://github.com/bycauazin" target="_blank" rel="noreferrer">GitHub</a>, <a href="https://www.instagram.com/bycauazin/" target="_blank" rel="noreferrer">Instagram</a> {t("e no", "and")} <a href="https://www.linkedin.com/in/caua-costa-santana/" target="_blank" rel="noreferrer">LinkedIn</a>.</p></section>
      </main>

      <footer className={styles.footer}><span>© {new Date().getFullYear()} Cauã · bycauãzin</span><div className={styles.socials} aria-label={t("Redes sociais", "Social media")}><a href="https://github.com/bycauazin" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/caua-costa-santana/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://www.instagram.com/bycauazin/" target="_blank" rel="noreferrer">Instagram</a></div><span>{t("feito com Next.js", "made with Next.js")}</span></footer>
    </div>
  );
}
