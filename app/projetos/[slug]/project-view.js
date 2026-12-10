"use client";

import Link from "next/link";
import { useProject, useProjectLabels, useProjects } from "../../data/projects-i18n";
import TechnologyIcon from "../../components/technology-icon";
import { useT } from "../../i18n/use-lang";
import { HeroShot, ProjectTitle } from "./case-hero";
import CaseFloatingActions from "./case-floating-actions";
import CaseGallery from "./case-gallery";
import CaseHeader from "./case-header";
import { Icon, SectionIcon, iconFor } from "./case-icons";
import { ReadingGuide } from "./case-shared";
import styles from "./project.module.css";

// Página de projeto gerada pelos dados (Cacau, nuCorre, o próprio portfólio) e a de projeto
// em desenvolvimento. Fica no cliente para trocar de idioma (textos em inglês: data/projects-en.js).

// Recurso: { icon, title, text } (ou só um texto, que ganha o ícone pelas palavras).
const asFeature = (f) => (typeof f === "string" ? { icon: iconFor(f), title: f, text: "" } : f);

// Título de seção: ícone no lugar do antigo número "01", "02".
function SectionTitle({ icon, id, title, intro }) {
  return (
    <>
      <div className={styles.sectionLabel}><SectionIcon name={icon} label={title} /><h2 id={id}>{title}</h2></div>
      {intro && <p className={styles.sectionIntro}>{intro}</p>}
    </>
  );
}

function FeatureGrid({ features }) {
  return (
    <ul className={styles.featureGrid}>
      {features.map(asFeature).map((f) => (
        <li key={f.title} className={f.wide ? styles.featureWide : undefined}>
          <span className={styles.featureIcon}><Icon name={f.icon} label={f.title} /></span>
          <div><strong>{f.title}</strong>{f.text && <p>{f.text}</p>}</div>
        </li>
      ))}
    </ul>
  );
}

// Identidade do produto (campo brand): a logo do próprio app, trocando com o tema, e a paleta.
function ProductBrand({ brand, title }) {
  const t = useT();
  return (
    <div className={styles.productBrand}>
      {/* eslint-disable-next-line @next/next/no-img-element -- SVG pequeno com ?v=, sem otimização */}
      <img className={`${styles.productLogo} ${styles.productLogoDark}`} src={brand.logo} alt={`${t("Logo do", "Logo of")} ${title.split(":")[0]}`} height={44} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={`${styles.productLogo} ${styles.productLogoLight}`} src={brand.logoLight ?? brand.logo} alt="" height={44} />
      {brand.colors && (
        <ul className={styles.palette} aria-label={t("Cores do app", "App colors")}>
          {brand.colors.map((c) => <li key={c.hex}><i style={{ background: c.hex }} />{c.name} <span>{c.hex}</span></li>)}
        </ul>
      )}
    </div>
  );
}

function Footer() {
  const t = useT();
  return (
    <footer className={styles.footer}>
      <span>© {new Date().getFullYear()} Cauã · bycauãzin</span>
      <Link href="/projetos">{t("Voltar aos projetos", "Back to projects")} ↑</Link>
    </footer>
  );
}

function ProjectUnderDevelopment({ project }) {
  const t = useT();
  const { categoryLabels, statusLabels } = useProjectLabels();
  const topics = [{ href: "#dev-title", label: t("Em desenvolvimento", "In development") }];
  if (project.features) topics.push({ href: "#features-title", label: t("O que está sendo construído", "What's being built") });
  if (project.progress) topics.push({ href: "#progress-title", label: t("Pronto e próximas etapas", "Done and next steps") });

  return (
    <div className={styles.page} id="top">
      <CaseHeader styles={styles} />

      <main>
        <section className={`${styles.developmentHero} ${project.image ? styles.developmentHeroShot : ""}`} aria-labelledby="project-title">
          <div className={styles.developmentBadgeWrap}>
            <p className={styles.kicker}>{categoryLabels[project.category]}</p>
            <span className={`${styles.projectStatus} ${styles.developmentStatus}`}>
              {statusLabels[project.status]}
            </span>
          </div>

          {project.image ? (
            <HeroShot project={project} preview />
          ) : (
            <div className={styles.developmentVisual} aria-hidden="true">
              <div className={styles.devOrb} />
              <div className={styles.devSignal} />
            </div>
          )}

          <div className={styles.developmentText}>
            <ProjectTitle title={project.title} />
            <p className={styles.projectGroup}>{project.group}</p>
            <p className={styles.summary}>{project.description}</p>
            <div className={styles.tags}>{project.technologies.map((technologyId) => <TechnologyIcon className={styles.techTag} technology={technologyId} size="sm" showLabel key={technologyId} />)}</div>
            <div className={styles.devIndicator}>
              <span className={styles.devDot} />
              <span>{t("Desenvolvimento em andamento", "Development in progress")}</span>
            </div>
          </div>
        </section>

        <section className={styles.developmentMessage} aria-labelledby="dev-title">
          <div className={styles.messageHeader}>
            <SectionIcon name="flag" />
            <h2 id="dev-title">{t("Em desenvolvimento", "In development")}</h2>
          </div>

          <div className={styles.messageBody}>
            {project.developmentSummary && <p>{project.developmentSummary}</p>}
            <p>{t("A cada etapa concluída, esta página ganha telas e novidades.", "Every time a step is finished, this page gets new screens and updates.")}</p>
          </div>
        </section>

        {project.features && (
          <section className={styles.developmentMessage} aria-labelledby="features-title">
            <div className={styles.messageHeader}>
              <SectionIcon name="list" />
              <h2 id="features-title">{t("O que está sendo construído", "What's being built")}</h2>
            </div>
            <FeatureGrid features={project.features} />
          </section>
        )}

        {project.progress && (
          <section className={styles.developmentMessage} aria-labelledby="progress-title">
            <div className={styles.messageHeader}>
              <SectionIcon name="result" />
              <h2 id="progress-title">{t("O que já está pronto e o que vem depois", "What's done and what comes next")}</h2>
            </div>
            <div className={styles.progressGrid}>
              <article className={styles.progressDone}>
                <span><Icon name="check" /> {t("Pronto", "Done")}</span>
                <ul>{project.progress.done.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
              <article>
                <span><Icon name="arrow" /> {t("Próximas etapas", "Next steps")}</span>
                <ol>{project.progress.next.map((item) => <li key={item}>{item}</li>)}</ol>
              </article>
            </div>
          </section>
        )}
      </main>

      {topics.length > 1 && <CaseFloatingActions sections={topics} />}
      <Footer />
    </div>
  );
}

export default function ProjectView({ slug }) {
  const project = useProject(slug);
  const all = useProjects();
  const { categoryLabels, statusLabels } = useProjectLabels();
  const t = useT();
  if (project.status === "em-desenvolvimento") {
    return <ProjectUnderDevelopment project={project} />;
  }

  // Página gerada pelos dados (Cacau, nuCorre, o próprio portfólio).
  const relatedProjects = (project.related ?? [])
    .map((relatedSlug) => all.find((item) => item.slug === relatedSlug))
    .filter(Boolean);

  const isSite = project.slug === "portfolio-bycauazin";
  const host = project.liveUrl ? project.liveUrl.replace(/^https?:\/\//, "") : project.title;
  const story = [
    ["problem", t("O problema", "The problem"), project.sections.problem],
    ["solution", t("A solução", "The solution"), project.sections.solution],
    ["result", t("O resultado", "The result"), project.sections.result],
  ];

  const topics = [];
  const featuresTitle = isSite ? t("O que o site tem", "What the site has") : t("O que o app faz", "What the app does");
  if (project.guide) topics.push({ href: "#guide-title", label: t("Resumo", "Summary") });
  if (project.screens) topics.push({ href: "#screens-title", label: t("As telas", "The screens") });
  if (project.features) topics.push({ href: "#features-title", label: featuresTitle });
  topics.push({ href: "#flow-title", label: t("Como as partes se conectam", "How the pieces connect") });
  topics.push({ href: "#details-title", label: t("Problema, solução e resultado", "Problem, solution and result") });
  if (relatedProjects.length) topics.push({ href: "#related-title", label: t("Projetos relacionados", "Related projects") });

  return (
    <div className={styles.page} id="top">
      <CaseHeader styles={styles} />

      <main>
        <section className={`${styles.hero} ${project.image ? styles.heroWithShot : ""}`} aria-labelledby="project-title">
          <div className={styles.heroCopy}>
            <div className={styles.heroTop}>
              <p>{categoryLabels[project.category]}</p>
              <span>{statusLabels[project.status]}</span>
            </div>
            <ProjectTitle title={project.title} />
            <p className={styles.projectGroup}>{project.group} · {project.type}</p>
            {project.brand && <ProductBrand brand={project.brand} title={project.title} />}
            <p className={styles.summary}>{project.description}</p>
            <div className={styles.tags}>{project.technologies.map((technologyId) => <TechnologyIcon className={styles.techTag} technology={technologyId} size="sm" showLabel key={technologyId} />)}</div>
            {project.liveUrl && <a className={styles.liveLink} href={project.liveUrl} target="_blank" rel="noreferrer">{project.liveLabel ?? t("Abrir o app e testar a demonstração", "Open the app and try the demo")} <span aria-hidden="true">↗</span></a>}
          </div>
          {project.image && <HeroShot project={project} />}
        </section>

        {project.guide && (
          <ReadingGuide
            className={styles.flowSection}
            plain={project.guide.plain}
            plainLink={project.screens ? { label: t("Ver as telas", "See the screens"), href: "#screens-title" } : { label: t("Ver o resultado", "See the result"), href: "#details-title" }}
            technical={project.guide.technical}
            technicalLink={{ label: t("Ver como as partes se conectam", "See how the pieces connect"), href: "#flow-title" }}
          />
        )}

        {project.screens && (
          <section className={styles.flowSection} aria-labelledby="screens-title" data-rail={t("As telas", "The screens")} data-rail-icon="screen">
            <SectionTitle icon="screen" id="screens-title" title={t("As telas", "The screens")} intro={isSite ? t("Do próprio site, como está no ar.", "From the site itself, as it is live.") : t("Da conta de demonstração, com dados fictícios.", "From the demo account, with sample data.")} />
            <CaseGallery screens={project.screens} host={host} />
          </section>
        )}

        {project.features && (
          <section className={styles.flowSection} aria-labelledby="features-title">
            <SectionTitle icon="list" id="features-title" title={featuresTitle} />
            <FeatureGrid features={project.features} />
          </section>
        )}

        <section className={styles.flowSection} aria-labelledby="flow-title">
          <SectionTitle icon="flow" id="flow-title" title={t("Como as partes se conectam", "How the pieces connect")} />
          <ol className={styles.pipeline}>
            {project.flow.map((step) => {
              const item = typeof step === "string" ? { icon: iconFor(step), label: step } : step;
              return (
                <li key={item.label}>
                  <span className={styles.pipelineIcon}><Icon name={item.icon} label={item.label} /></span>
                  <strong>{item.label}</strong>
                  {item.note && <small>{item.note}</small>}
                </li>
              );
            })}
          </ol>
        </section>

        <section className={styles.detailsSection} aria-labelledby="details-title">
          <SectionTitle icon="result" id="details-title" title={t("Problema, solução e resultado", "Problem, solution and result")} />
          <div className={styles.storyGrid}>
            {story.map(([icon, title, text]) => (
              <article key={title}>
                <span className={styles.featureIcon}><Icon name={icon} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <ul className={styles.storyMeta}>
            <li><Icon name="user" /><span><strong>{t("Minha parte:", "My part:")}</strong> {project.sections.role}</span></li>
            <li><Icon name="eye" /><span><strong>{t("Onde ver:", "Where to see it:")}</strong> {project.sections.evidence}</span></li>
          </ul>
        </section>

        {relatedProjects.length > 0 && (
          <section className={styles.relatedSection} aria-labelledby="related-title">
            <p className={styles.kicker}>{t("Conexões", "Connections")}</p>
            <h2 id="related-title">{t("Projetos relacionados", "Related projects")}</h2>
            {relatedProjects.map((related) => (
              <Link href={`/projetos/${related.slug}`} key={related.slug}>
                <span>{categoryLabels[related.category]}</span><strong>{related.title}</strong><b>→</b>
              </Link>
            ))}
          </section>
        )}
      </main>

      <CaseFloatingActions sections={topics} />
      <Footer />
    </div>
  );
}
