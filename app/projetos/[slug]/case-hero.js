"use client";

import Image from "next/image";
import { useProject, useProjectLabels } from "../../data/projects-i18n";
import { useT } from "../../i18n/use-lang";
import TechnologyIcon from "../../components/technology-icon";
import styles from "./project.module.css";

// Título "Nome: o que é" (ex.: "Cacau: controle financeiro"): o nome fica grande e o resto vira uma linha menor.
export function ProjectTitle({ title, id = "project-title" }) {
  const [name, tagline] = title.split(/:\s+(.+)/);
  return (
    <h1 id={id}>
      {tagline ? <>{name}<span className={styles.titleTagline}><span className={styles.titleColon}>: </span>{tagline}</span></> : title}
    </h1>
  );
}

// Moldura de navegador no topo da página: a foto de capa do projeto ou uma tela recriada (children).
export function HeroShot({ project, address, preview = false, children }) {
  const t = useT();
  const host = address ?? (project.liveUrl ? project.liveUrl.replace(/^https?:\/\//, "") : project.title);
  return (
    <figure className={styles.heroShot}>
      <div className={styles.shotBar} aria-hidden="true"><i /><i /><i /><span>{host}</span></div>
      {children ?? <Image src={project.image} alt={`${t("Tela do", "Screenshot of")} ${project.title}`} width={1280} height={800} sizes="(max-width: 900px) 100vw, 520px" priority />}
      {preview && <figcaption>{t("Prévia do que já está pronto", "A preview of what's already done")}</figcaption>}
    </figure>
  );
}

// Topo padrão das páginas de projeto, usado também pelos estudos de caso escritos à mão.
// title e summary trocam o texto do catálogo pelo do case; screen troca a foto por uma tela recriada.
export default function CaseHero({ slug, title, summary, screen, address, titleId = "project-title" }) {
  const project = useProject(slug);
  const { categoryLabels, statusLabels } = useProjectLabels();
  const status = statusLabels[project.status];
  const group = project.type === status ? project.group : `${project.group} · ${project.type}`;
  const hasShot = Boolean(screen || project.image);

  return (
    <section className={`${styles.hero} ${hasShot ? styles.heroWithShot : ""}`} aria-labelledby={titleId}>
      <div className={styles.heroCopy}>
        <div className={styles.heroTop}>
          <p>{categoryLabels[project.category]}</p>
          <span>{status}</span>
        </div>
        <ProjectTitle title={title ?? project.title} id={titleId} />
        <p className={styles.projectGroup}>{group}</p>
        <p className={styles.summary}>{summary ?? project.description}</p>
        <div className={styles.tags}>{project.technologies.map((technologyId) => <TechnologyIcon className={styles.techTag} technology={technologyId} size="sm" showLabel key={technologyId} />)}</div>
      </div>
      {hasShot && <HeroShot project={project} address={address}>{screen}</HeroShot>}
    </section>
  );
}
