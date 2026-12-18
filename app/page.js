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
import { Icon } from "./projetos/[slug]/case-icons";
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
import HeroOutline from "./components/hero-outline";
import SnapCursor from "./components/snap-cursor";
import MobileMenu from "./components/mobile-menu";
import { useLightMode } from "./components/use-theme";
import LangToggle from "./i18n/lang-toggle";
import { L, useT } from "./i18n/use-lang";
import PrivateLessons from "./private-lessons";
import CaseRail from "./projetos/[slug]/case-rail";
import SocialIcon from "./components/social-icon";
import { EMAIL, GITHUB_URL, INSTAGRAM_URL, LINKEDIN_URL, whatsappLink, whatsappMessages } from "./data/contact";


const mobileLinks = [
  { href: "#sobre", label: L("Sobre", "About") },
  { href: "#projetos", label: L("Projetos", "Projects") },
  { href: "#aulas", label: L("Aulas", "Lessons") },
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

// Desenvolvimento (linguagens, frameworks e banco) em destaque; automação e dados como grupo secundário.
const technologyGroups = [
  { id: "dev", title: L("Desenvolvimento", "Development"), items: ["javascript", "typescript", "python", "html", "css", "react", "nextjs", "nodejs", "postgresql", "prisma"] },
  { id: "automation", title: L("Automação e dados", "Automation & data"), items: ["power-automate", "power-bi", "sharepoint", "excel"], secondary: true },
];
const [devTechnologies, automationTechnologies] = technologyGroups;
const homepageTechnologies = technologyGroups.flatMap((group) => group.items);

export default function Home() {
  const [lightMode, toggleTheme] = useLightMode();
  const [showAllTech, setShowAllTech] = useState(false);
  const t = useT();
  const themeLabel = lightMode ? t("Ativar tema escuro", "Switch to dark theme") : t("Ativar tema claro", "Switch to light theme");
  const whatsappLabel = t("Chamar no WhatsApp", "Message me on WhatsApp");
  const whatsappTop = whatsappLink(t(whatsappMessages.top));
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
        <nav className={styles.nav} aria-label={t("Navegação principal", "Main navigation")}><a href="#sobre">{t("Sobre", "About")}</a><a href="#projetos">{t("Projetos", "Projects")}</a><a href="#aulas">{t("Aulas", "Lessons")}</a></nav>
        <div className={styles.headerActions}>
          <LangToggle />
          <button className={styles.themeToggle} type="button" onClick={toggleTheme} aria-label={themeLabel} title={themeLabel}><span aria-hidden="true">{lightMode ? "☾" : "☼"}</span></button>
          <a className={`${styles.headerCta} ${styles.headerWhatsApp}`} href={whatsappTop} target="_blank" rel="noreferrer" aria-label={whatsappLabel}>
            <WhatsAppIcon size={20} />
            <span>{whatsappLabel}</span>
          </a>
          <MobileMenu links={links} />
        </div>
      </header>

      <main>
        <section className={styles.hero} id="inicio" aria-labelledby="hero-title">
          {/* Fundo do topo no celular (no PC fica escondido). */}
          <div className={styles.heroMobileBg} aria-hidden="true">
            <picture className={styles.heroPicture}><source media="(max-width: 760px)" srcSet="/hero/codigo-monitor-desfocado-mobile.jpg" /><img className={styles.heroBackground} src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" alt="" /></picture>
            <span className={styles.heroShade} />
          </div>
          <HeroOutline />
          <HeroCircuitField className={styles.heroField} light={lightMode} />
          <div className={styles.heroGlow} aria-hidden="true" />
          {/* Topo único para todas as telas (mesmo texto no celular e no PC; só o layout muda em page.module.css).
              PC: três colunas, sistemas à esquerda, notebook ao centro e aulas à direita.
              Celular: coluna com título, texto, números, "Ensino na prática" e o notebook. */}
          <div className={styles.heroCopy}>
            {/* coluna da esquerda: título, texto e indicação de projetos */}
            <div className={styles.heroLeft}>
              <div className={styles.heroTop}>
                <p className={styles.eyebrow}><span /> Cauã · {t("desenvolvedor & professor", "developer & teacher")}</p>
                {/* letra por letra com SplitText (home-motion.js) */}
                {/* O h1 tem a frase inteira no aria-label (leitores de tela) e no próprio HTML (Google): as linhas
                    terminam com espaço, então o texto do h1 é "Criação de sites, sistemas e automações." */}
                <h1 id="hero-title" className={styles.heroDisplay} aria-label={t("Criação de sites, sistemas e automações.", "Building websites, systems and automations.")}>
                  <span className={styles.heroLine} data-hero-line="" aria-hidden="true">{t("Criação de ", "Building ")}</span>
                  {/* quebras escolhidas pelo usuário: "Criação de / sites, sistemas / e automações." (sem "sites," sozinho) */}
                  <span className={styles.heroLine} data-hero-line="" aria-hidden="true">{t("sites, sistemas ", "websites, systems ")}</span>
                  {/* cada [data-hero-line] tem um texto só (o SplitText troca o nó; com dois, a troca de idioma falha):
                      "e" e "automações." são duas peças lado a lado na mesma linha */}
                  <span className={styles.heroLineRow}>
                    <span className={styles.heroLine} data-hero-line="" aria-hidden="true">{t("e ", "and ")}</span>{" "}
                    <span className={`${styles.heroLine} ${styles.heroLineAccent}`} data-hero-line="" aria-hidden="true">{t("automações.", "automations.")}</span>
                  </span>
                </h1>
                <p className={styles.heroText}>{t("Crio landing pages, sistemas web e dashboards. Também automatizo tarefas e conecto as ferramentas que você já usa.", "I build landing pages, web applications, and dashboards. I also automate tasks and connect the tools you already use.")}</p>
                <div className={styles.heroActions}>
                  <a className={styles.heroPrimary} href="#projetos">{t("Ver projetos", "See projects")} <span aria-hidden="true">↓</span></a>
                  {/* em espaço estreito o texto encurta para "WhatsApp" (container query em page.module.css): tudo numa linha */}
                  <a className={styles.heroSecondary} href={whatsappTop} target="_blank" rel="noreferrer" aria-label={t("Falar no WhatsApp", "Message on WhatsApp")}><WhatsAppIcon size={19} /> <span className={styles.waLong}>{t("Falar no WhatsApp", "Message on WhatsApp")}</span><span className={styles.waShort} aria-hidden="true">WhatsApp</span></a>
                </div>
              </div>
            </div>
            {/* coluna do meio: o notebook no centro do topo */}
            <div className={styles.heroCenter}>
              {/* palco do notebook: o tamanho dele sai do tamanho do palco (container query), então nunca encosta no texto */}
              <div className={styles.heroStage}>
                {/* celular: espaço onde o notebook 3D fica no topo (no PC ele usa o lugar da foto) */}
                <span className={styles.notebookHeroSlot} data-notebook-hero="" aria-hidden="true" />
                <div className={styles.heroVisual} aria-label={t("Foto de perfil de Cauã", "Profile photo of Cauã")}><div className={styles.visualGrid} aria-hidden="true" /><div className={styles.heroCircuit} aria-hidden="true"><span /><span /><span /></div><div className={styles.avatarFrame}><Image className={styles.profileImage} src="/foto-perfil-web.jpg" alt={t("Cauã usando fones de ouvido", "Cauã wearing headphones")} fill preload sizes="(max-width: 760px) 300px, 360px" /></div></div>
              </div>
            </div>
            {/* coluna da direita: "Ensino na prática" embaixo */}
            <div className={styles.heroRight}>
              <div className={styles.heroBottom}>
                <p className={styles.heroStatement} aria-label={t("Ensino na prática.", "I teach hands-on.")}>
                  <span className={styles.heroLine} data-hero-line="" aria-hidden="true">{t("Ensino na ", "I teach ")}</span>
                  <span className={`${styles.heroLine} ${styles.heroLineAccent}`} data-hero-line="" aria-hidden="true">{t("prática.", "hands-on.")}</span>
                </p>
                <p className={styles.heroNote}>{t("Aulas particulares de programação e análise de dados, com um projeto de verdade sendo montado desde a primeira aula.", "Private lessons in programming and data analysis, building a real project from the very first class.")}</p>
                {/* só no celular: resumo curto no lugar dos dois textos longos (o do título e o de "Ensino na prática") */}
                <p className={styles.heroSummary}>{t("Sites, sistemas e dashboards sob medida. Aulas particulares com projeto de verdade.", "Custom websites, systems and dashboards. Private lessons with a real project.")}</p>
                {/* redes do lado direito (pedido do usuário): a esquerda fica só com Ver projetos e WhatsApp */}
                <div className={styles.heroSocials} aria-label={t("Redes sociais", "Social media")}>
                  <a className={styles.heroIconLink} href={GITHUB_URL} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><SocialIcon social="github" /></a>
                  <a className={styles.heroIconLink} href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><SocialIcon social="linkedin" /></a>
                  <a className={styles.heroIconLink} href={INSTAGRAM_URL} target="_blank" rel="noreferrer" aria-label="Instagram" title="Instagram"><SocialIcon social="instagram" /></a>
                </div>
              </div>
            </div>
            <div className={styles.heroProof}><HomeProof /></div>
          </div>
        </section>

        <section className={styles.aboutSection} id="sobre" data-circuit-sweep="0" aria-labelledby="about-title" data-rail={t("Quem sou eu", "Who I am")} data-rail-icon="user"><div className={styles.socialPost} data-motion-social-post=""><div className={styles.socialPostHeader}><Image className={styles.instagramLogo} src="/foto-perfil-web.jpg" alt="Cauã" width={20} height={20} /><strong>bycauãzin</strong><a className={styles.instagramBadge} href="https://www.instagram.com/bycauazin/" target="_blank" rel="noreferrer" aria-label={t("Ver @bycauazin no Instagram", "See @bycauazin on Instagram")} title={t("Ver no Instagram", "See on Instagram")}><svg viewBox="0 0 24 24" aria-hidden="true"><defs><radialGradient id="ig-gradient" cx="30%" cy="107%" r="150%"><stop offset="0" stopColor="#fdf497" /><stop offset="0.05" stopColor="#fdf497" /><stop offset="0.45" stopColor="#fd5949" /><stop offset="0.6" stopColor="#d6249f" /><stop offset="0.9" stopColor="#285AEB" /></radialGradient></defs><path fill="url(#ig-gradient)" d={siInstagram.path} /></svg><span>Instagram</span></a></div><div className={styles.socialMedia}><SocialVideo /></div><div className={styles.socialPostFooter}><div className={styles.postActions} aria-label={t("Ações da publicação", "Post actions")}><span>♡</span><span>◯</span><span>➤</span></div><span className={styles.postLabel}>{t("Reels no Instagram", "Instagram Reels · in Portuguese")}</span></div></div><div className={styles.aboutCopy} data-motion-about-copy=""><p className={styles.kicker}>{t("Quem sou eu", "Who I am")}</p><RevealText id="about-title" label={t("Muito prazer, eu sou o Cauã.", "Nice to meet you, I'm Cauã.")} lines={t(["Muito prazer,", <span key="me">eu sou o <em>Cauã.</em></span>], ["Nice to meet you,", <span key="me">I&apos;m <em>Cauã.</em></span>])} /><ScrubWords className={styles.aboutLead} text={t("Tenho 22 anos e dou aula desde os 18. Fui coordenador de uma escola de cursos profissionalizantes e foi lá que me apaixonei por programação e análise de dados.", "I'm 22 and I've been teaching since I was 18. I coordinated a vocational training school, and that's where I fell in love with programming and data analysis.")} />{t(<p>Gosto de resolver problema e de criar coisa nova. Um processo que toma o dia de alguém vira sistema, uma pilha de planilhas vira painel, uma ideia vira site no ar.</p>, <p>I like solving problems and building new things. A process that eats someone&apos;s day becomes a system, a pile of spreadsheets becomes a dashboard, an idea becomes a live website.</p>)}<ul className={styles.aboutPoints} role="list"><li><span className={styles.aboutBadge}><Icon name="phone" /></span>{t("Você fala direto comigo, da primeira conversa à entrega", "You talk straight to me, from the first chat to launch")}</li><li><span className={styles.aboutBadge}><Icon name="teaching" /></span>{t("Explico tudo sem enrolação. Vício de professor", "I explain everything plainly. Teacher's habit")}</li><li><span className={styles.aboutBadge}><Icon name="code" /></span>{t("React, Next.js, Node.js, Python, Power Automate e Power BI", "React, Next.js, Node.js, Python, Power Automate and Power BI")}</li></ul><p className={styles.aboutInsta}>{t("No Instagram, mostro o lado engraçado (e real) da vida de quem programa.", "On Instagram, I show the funny (and real) side of life as a programmer, in Portuguese.")}</p></div></section>

        <section className={styles.techSection} aria-labelledby="tech-title" data-rail={t("Tecnologias", "Technologies")} data-rail-icon="code" data-circuit-sweep="0">
          <div className={styles.techHeading}><div><p className={styles.kicker} data-motion-tech-label="">{t("Ferramentas do dia a dia", "Everyday tools")}</p><RevealText id="tech-title" label={t("O que eu uso para tirar ideias do papel.", "What I use to get ideas off the ground.")} lines={t(["O que eu uso para", <span key="paper">tirar ideias do <em>papel.</em></span>], ["What I use to", <span key="paper">get ideas off the <em>ground.</em></span>])} /></div><span className={styles.notebookDock} data-notebook-dock="" aria-hidden="true" /><button className={styles.techToggle} type="button" aria-expanded={showAllTech} aria-controls="tech-list" onClick={() => setShowAllTech(!showAllTech)}>{showAllTech ? t("Voltar ao carrossel", "Back to carousel") : `${t("Mostrar tudo", "Show all")} (${homepageTechnologies.length})`}<span aria-hidden="true">{showAllTech ? "↺" : "↓"}</span></button></div>
          <div id="tech-list">
            {showAllTech ? (
              <div className={styles.techGrid}>{technologyGroups.map((group, groupIndex) => <div className={`${styles.techCategory} ${group.secondary ? styles.techCategorySecondary : ""}`} key={group.id}><h3>{t(group.title)}</h3><div className={styles.techCategoryItems}>{group.items.map((technology, index) => <span className={styles.techAppear} style={{ "--i": groupIndex * 3 + index }} key={technology}><TechnologyIcon className={styles.techItem} technology={technology} size="sm" showLabel /></span>)}</div></div>)}</div>
            ) : (
              <>
              <div className={styles.techCarousel} aria-label={t(devTechnologies.title)}><div className={styles.techTrack}>{[0, 1].map((copy) => <div className={styles.techGroup} aria-hidden={copy === 1 ? true : undefined} key={copy}>{devTechnologies.items.map((technology) => <span data-motion-tech="" key={technology}><TechnologyIcon className={styles.techItem} technology={technology} size="sm" showLabel /></span>)}</div>)}</div></div>
              <div className={styles.techSecondary}><h3>{t(automationTechnologies.title)}</h3><div>{automationTechnologies.items.map((technology) => <span data-motion-tech="" key={technology}><TechnologyIcon className={styles.techItem} technology={technology} size="sm" showLabel /></span>)}</div></div>
              </>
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

        <HomeFaq />

        <section className={styles.contactSection} id="contato" data-motion-contact="" aria-labelledby="contact-title" data-rail={t("Contato", "Contact")} data-rail-icon="phone">
          <span className={styles.contactAura} aria-hidden="true" />
          <p className={styles.kicker}>{t("Contato", "Contact")}</p>
          <RevealText id="contact-title" label={t("Gostou do que viu? Me chama.", "Like what you see? Let's talk.")} lines={t(["Gostou do que viu?", <em key="call">Me chama.</em>], ["Like what you see?", <em key="call">Let&apos;s talk.</em>])} />
          <p>{t("Me conta o que você tem em mente. Pode ser um projeto, uma aula ou uma proposta de trabalho.", "Tell me what you have in mind. It could be a project, a lesson or a job opportunity.")}</p>
          <a className={styles.contactButton} href={whatsappLink(t(whatsappMessages.quote))} target="_blank" rel="noreferrer"><WhatsAppIcon size={21} /> {whatsappLabel}</a>
          <p className={styles.contactSocials}>{t("Ou me acha no", "Or find me on")} <a href={GITHUB_URL} target="_blank" rel="noreferrer">GitHub</a>, <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram</a> {t("e no", "and")} <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">LinkedIn</a>. {t("Por e-mail:", "By email:")} <a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
        </section>
      </main>

      <footer className={styles.footer}><span>© {new Date().getFullYear()} Cauã · bycauãzin</span><div className={styles.socials} aria-label={t("Redes sociais", "Social media")}><a href="https://github.com/bycauazin" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/caua-costa-santana/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://www.instagram.com/bycauazin/" target="_blank" rel="noreferrer">Instagram</a></div><span>{t("feito com Next.js", "made with Next.js")}</span></footer>
    </div>
  );
}
