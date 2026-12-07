"use client";

import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { siInstagram } from "simple-icons";
import { useState } from "react";
import FeaturedStack from "./components/featured-stack";
import HeroNotebook from "./components/hero-notebook";
import ProjectRing from "./components/project-ring";
import HomeMotion from "./components/home-motion";
import RevealText from "./components/reveal-text";
import SocialIcon from "./components/social-icon";
import SocialVideo from "./components/social-video";
import TechnologyIcon from "./components/technology-icon";
import WhatsAppIcon from "./components/whatsapp-icon";
import cards from "./detail-cards.module.css";
import styles from "./page.module.css";
import BrandLogo from "./components/brand-logo";
import BrandName from "./components/brand-name";
import HeroCircuitField from "./components/hero-circuit-field";
import SnapCursor from "./components/snap-cursor";
import HeroOutline from "./components/hero-outline";
import MobileMenu from "./components/mobile-menu";
import { useLightMode } from "./components/use-theme";
import LangToggle from "./i18n/lang-toggle";
import { L, useT } from "./i18n/use-lang";
import PrivateLessons from "./private-lessons";
import CaseRail from "./projetos/[slug]/case-rail";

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

// Opções de fundo do hero (em /public/hero): "codigo-monitor-desfocado" (em uso: sem texto legível atrás do título), "codigo-monitor", "dev-noturno" ou "setup-escuro".
const heroBackground = "/hero/codigo-monitor-desfocado.jpg";
// No celular (até 760px) usa um recorte do centro com menos desfoque.
const heroBackgroundMobile = "/hero/codigo-monitor-desfocado-mobile.jpg";
const { props: heroBackgroundProps } = getImageProps({ src: heroBackground, alt: "", fill: true, sizes: "100vw" });

export default function Home() {
  const [lightMode, toggleTheme] = useLightMode();
  const [showAllTech, setShowAllTech] = useState(false);
  const t = useT();
  const themeLabel = lightMode ? t("Ativar tema escuro", "Switch to dark theme") : t("Ativar tema claro", "Switch to light theme");
  const links = mobileLinks.map((link) => ({ ...link, label: t(link.label) }));

  return (
    <div className={`${styles.page} ${lightMode ? styles.light : ""}`} data-home-motion="">
      <HomeMotion />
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
          <picture className={styles.heroPicture}>
            <source media="(max-width: 760px)" srcSet={heroBackgroundMobile} />
            <img {...heroBackgroundProps} alt="" className={styles.heroBackground} fetchPriority="high" />
          </picture>
          <span className={styles.heroShade} aria-hidden="true" />
          <HeroCircuitField className={styles.heroField} light={lightMode} />
          <HeroOutline />
          <div className={styles.heroCopy}><p className={styles.eyebrow}><span /> Cauã · {t("desenvolvedor & professor", "developer & teacher")}</p><RevealText as="h1" id="hero-title" label={t("Desenvolvimento de sistemas e automação de processos. Ensino na prática.", "Building systems and automating processes. Teaching hands-on.")} lines={[t("Desenvolvimento de sistemas e automação de processos.", "Building systems and automating processes."), <em key="teaching">{t("Ensino na prática.", "Teaching hands-on.")}</em>]} /><p className={styles.heroText}>{t("Desenvolvimento web, automação e dados para deixar negócios mais simples, conectados e eficientes.", "Web development, automation and data to make businesses simpler, more connected and more efficient.")}</p><span className={styles.notebookHeroSlot} data-notebook-hero="" aria-hidden="true" /><div className={styles.heroActions}><a className={styles.buttonPrimary} href="#contato">{t("Falar sobre um projeto", "Talk about a project")} <span aria-hidden="true">↗</span></a><a className={styles.textLink} href="#projetos">{t("Ver projetos", "See projects")} <span aria-hidden="true">↓</span></a></div></div>
          <div className={styles.heroVisual} aria-label={t("Foto de perfil de Cauã", "Profile photo of Cauã")}><div className={styles.visualGrid} aria-hidden="true" /><div className={styles.heroCircuit} aria-hidden="true"><span /><span /><span /></div><div className={styles.avatarFrame}><Image className={styles.profileImage} src="/foto-perfil.jpg" alt={t("Cauã usando fones de ouvido", "Cauã wearing headphones")} fill preload sizes="(max-width: 760px) 300px, 360px" /></div></div>
        </section>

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

        <section className={styles.casesSection} id="projetos" data-circuit-sweep="0" aria-labelledby="cases-title" data-rail={t("Projetos", "Projects")} data-rail-icon="folder">{/* título fixo no alto enquanto os 4 destaques empilham por baixo; o notebook 3D fica parado nele */}<div className={styles.featuredPin}><div className={styles.sectionHeading} data-motion-project-intro=""><div><p className={styles.kicker}>{t("Projetos", "Projects")}</p><RevealText id="cases-title" label={t("Projetos em destaque", "Featured projects")} lines={t(["Projetos em", <em key="featured">destaque</em>], ["Featured", <em key="featured">projects</em>])} /><p className={styles.sectionSubtitle}>{t("Desenvolvimento web, automação e dados, na prática.", "Web development, automation and data, put to work.")}</p></div><span className={`${styles.notebookDock} ${styles.notebookDockPin}`} data-notebook-dock="" aria-hidden="true" /></div>
          <FeaturedStack /></div>
          <ProjectRing />
          <div className={styles.projectsCtaWrap} data-motion-project-cta=""><Link className={styles.buttonPrimary} href="/projetos">{t("Acessar meus projetos", "See all my projects")} <span aria-hidden="true">→</span></Link></div></section>

        <PrivateLessons />

        <section className={styles.aboutSection} id="sobre" data-circuit-sweep="0" aria-labelledby="about-title" data-rail={t("Sobre mim", "About me")} data-rail-icon="user"><div className={styles.socialPost} data-motion-social-post=""><div className={styles.socialPostHeader}><Image className={styles.instagramLogo} src="/foto-perfil.jpg" alt="Cauã" width={20} height={20} /><strong>bycauãzin</strong><a className={styles.instagramBadge} href="https://www.instagram.com/bycauazin/" target="_blank" rel="noreferrer" aria-label={t("Ver @bycauazin no Instagram", "See @bycauazin on Instagram")} title={t("Ver no Instagram", "See on Instagram")}><svg viewBox="0 0 24 24" aria-hidden="true"><defs><radialGradient id="ig-gradient" cx="30%" cy="107%" r="150%"><stop offset="0" stopColor="#fdf497" /><stop offset="0.05" stopColor="#fdf497" /><stop offset="0.45" stopColor="#fd5949" /><stop offset="0.6" stopColor="#d6249f" /><stop offset="0.9" stopColor="#285AEB" /></radialGradient></defs><path fill="url(#ig-gradient)" d={siInstagram.path} /></svg><span>Instagram</span></a></div><div className={styles.socialMedia}><SocialVideo /></div><div className={styles.socialPostFooter}><div className={styles.postActions} aria-label={t("Ações da publicação", "Post actions")}><span>♡</span><span>◯</span><span>➤</span></div><span className={styles.postLabel}>{t("Reels no Instagram", "Instagram Reels · in Portuguese")}</span></div></div><div className={styles.aboutCopy} data-motion-about-copy=""><p className={styles.kicker}>{t("Sobre mim", "About me")}</p><RevealText id="about-title" label={t("Professor, dev e agoniado.", "Teacher, dev and restless.")} lines={t(["Professor, dev", <span key="restless">e <em>agoniado</em>.</span>], ["Teacher, dev", <span key="restless">and <em>restless</em>.</span>])} />{t(<><p>Eu sou o Cauã, agoniado de carteirinha: se uma tarefa se repete três vezes, eu já estou pensando em como automatizar.</p><p><strong>Como dev</strong>, crio sistemas web, automações e dashboards com React, Next.js, Node.js, PostgreSQL, Python, Power Automate e Power BI. Começo pelo problema e só depois escolho a ferramenta.</p><p><strong>Como professor</strong>, já coordenei uma escola de cursos. Hoje dou aulas particulares de programação e análise de dados, com exercícios e projetos feitos na aula.</p><p>No Instagram, mostro o lado engraçado (e real) da vida de quem programa.</p></>, <><p>I&apos;m Cauã, restless to the core: if a task repeats three times, I&apos;m already working out how to automate it.</p><p><strong>As a dev</strong>, I build web systems, automations and dashboards with React, Next.js, Node.js, PostgreSQL, Python, Power Automate and Power BI. I start with the problem and only then pick the tool.</p><p><strong>As a teacher</strong>, I used to coordinate a training school. Today I give private lessons in programming and data analysis, with exercises and projects built in class.</p><p>On Instagram, I show the funny (and real) side of life as a programmer, in Portuguese.</p></>)}</div></section>

        <section className={styles.socialsSection} data-circuit-sweep="-70" aria-labelledby="socials-title" data-rail={t("Redes sociais", "Social media")} data-rail-icon="globe"><div className={styles.socialsHeading} data-motion-socials-heading=""><RevealText id="socials-title" label={t("Onde me encontrar", "Where to find me")} lines={t(["Onde me", <em key="find">encontrar</em>], ["Where to", <em key="find">find me</em>])} /><p className={styles.socialsSubtitle}>{t("Minhas redes sociais, ideias e conexões.", "My social media, ideas and connections.")}</p></div><div className={styles.socialLinks}><a className={styles.socialLink} data-motion-social-link="" href="https://github.com/bycauazin" target="_blank" rel="noreferrer"><SocialIcon className={styles.socialIcon} social="github" /><span>GitHub</span><span className={styles.socialArrow} aria-hidden="true">↗</span></a><a className={styles.socialLink} data-motion-social-link="" href="https://www.instagram.com/bycauazin/" target="_blank" rel="noreferrer"><SocialIcon className={styles.socialIcon} social="instagram" /><span>Instagram</span><span className={styles.socialArrow} aria-hidden="true">↗</span></a><a className={styles.socialLink} data-motion-social-link="" href="https://www.linkedin.com/in/caua-costa-santana/" target="_blank" rel="noreferrer"><SocialIcon className={styles.socialIcon} social="linkedin" /><span>LinkedIn</span><span className={styles.socialArrow} aria-hidden="true">↗</span></a></div></section>

        <section className={styles.contactSection} id="contato" data-motion-contact="" aria-labelledby="contact-title" data-rail={t("Contato", "Contact")} data-rail-icon="phone"><span className={styles.contactAura} aria-hidden="true" /><p className={styles.kicker}>{t("Tem um desafio?", "Got a challenge?")}</p><RevealText id="contact-title" label={t("Vamos transformar isso em próximo passo.", "Let's turn it into the next step.")} lines={t(["Vamos transformar isso em", <em key="next">próximo passo.</em>], ["Let's turn it into", <em key="next">the next step.</em>])} /><p>{t("Me conte o que você precisa. A primeira conversa é o começo para entender e desenvolver a solução.", "Tell me what you need. Our first conversation is where we start understanding the problem and building the solution.")}</p><a className={styles.contactButton} href="https://wa.me/5521988120757" target="_blank" rel="noreferrer"><WhatsAppIcon size={21} /> {t("Chamar no WhatsApp", "Message me on WhatsApp")} <span aria-hidden="true">↗</span></a></section>
      </main>

      <footer className={styles.footer}><span>© {new Date().getFullYear()} Cauã · bycauãzin</span><div className={styles.socials} aria-label={t("Redes sociais", "Social media")}><a href="https://github.com/bycauazin" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/caua-costa-santana/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://www.instagram.com/bycauazin/" target="_blank" rel="noreferrer">Instagram</a></div><span>{t("feito com Next.js", "made with Next.js")}</span></footer>
    </div>
  );
}
