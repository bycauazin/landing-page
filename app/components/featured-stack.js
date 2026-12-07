"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { projects } from "../data/projects";
import { useProjectLabels, useProjects } from "../data/projects-i18n";
import { useT } from "../i18n/use-lang";
import TechnologyIcon from "./technology-icon";
import styles from "./featured-stack.module.css";

/*
 * Pilha dos 4 destaques na home: cada cartão gruda no topo (sticky) e o próximo sobe por cima.
 * O de baixo encolhe e escurece um pouco enquanto é coberto (a variável --k, de 0 a 1, vem da rolagem).
 * Só transform e opacidade de uma camada por cima; nada roda com "reduzir movimento" (os cartões só empilham).
 */
const featured = projects
  .filter((project) => project.featured)
  .sort((a, b) => a.featuredOrder - b.featuredOrder)
  .slice(0, 4);

export default function FeaturedStack() {
  const listRef = useRef(null);
  const t = useT();
  const all = useProjects();
  const { categoryLabels, statusLabels } = useProjectLabels();
  const items = featured.map((project) => all.find((item) => item.slug === project.slug));

  // Os cartões grudam logo abaixo do título fixo de "Projetos em destaque" (irmão anterior da lista).
  useEffect(() => {
    const list = listRef.current;
    const heading = list?.previousElementSibling;
    if (!list || !heading) return undefined;
    const measure = () => list.style.setProperty("--head", `${Math.round(heading.offsetHeight + 16)}px`);
    const observer = new ResizeObserver(measure);
    observer.observe(heading);
    measure();
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const list = listRef.current;
    if (!list || matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const cards = [...list.querySelectorAll("[data-stack-card]")];
    let raf = 0;
    let visible = false;

    const heading = list.previousElementSibling;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      // Fim da pilha: o último cartão chegou ao lugar dele e a pilha começa a subir. O título fixo
      // sobe junto (senão os cartões passam por cima dele) e o notebook, preso ao título, vai junto.
      // (acompanha o cartão que mais subiu acima do lugar em que gruda)
      if (heading) {
        const lift = cards.reduce((most, card) => Math.max(most, (parseFloat(getComputedStyle(card).top) || 0) - card.getBoundingClientRect().top), 0);
        heading.style.transform = lift > 0.5 ? `translateY(${-lift}px)` : "";
      }
      cards.forEach((card, index) => {
        const next = cards[index + 1];
        if (!next) return;
        const stickyTop = parseFloat(getComputedStyle(next).top) || 0;
        const k = Math.max(0, Math.min(1, 1 - (next.getBoundingClientRect().top - stickyTop) / (vh * 0.7)));
        card.style.setProperty("--k", k.toFixed(3));
      });
    };
    const request = () => { if (visible && !raf) raf = requestAnimationFrame(update); };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; request(); }, { rootMargin: "200px 0px" });
    observer.observe(list);
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <ol className={styles.stack} ref={listRef} aria-label={t("Projetos em destaque", "Featured projects")}>
      {items.map((project, index) => (
        <li className={styles.item} style={{ "--i": index }} data-stack-card="" key={project.slug}>
          <Link className={styles.card} href={`/projetos/${project.slug}`} aria-label={`${project.title}. ${t("Ver página do projeto.", "See the project page.")}`}>
            <figure className={styles.shot}>
              {project.image
                ? <Image src={project.image} alt={`${t("Tela do", "Screenshot of")} ${project.title}`} width={1280} height={800} sizes="(max-width: 760px) 100vw, 640px" />
                : <span className={styles.icons}>{project.technologies.slice(0, 4).map((id) => <TechnologyIcon technology={id} size="lg" key={id} />)}</span>}
            </figure>
            <div className={styles.copy}>
              <div className={styles.meta}>
                <span>{categoryLabels[project.category]}</span>
                <span className={`${styles.status} ${project.status === "em-desenvolvimento" ? styles.building : ""}`}>{statusLabels[project.status]}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className={styles.tags}>{project.technologies.slice(0, 6).map((id) => <TechnologyIcon className={styles.tag} technology={id} size="sm" showLabel key={id} />)}</div>
              <span className={styles.more}>{t("Ver o projeto", "See the project")} <span aria-hidden="true">→</span></span>
            </div>
          </Link>
        </li>
      ))}
    </ol>
  );
}
