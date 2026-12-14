"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { projects } from "../data/projects";
import { localizeProject, useProjectLabels } from "../data/projects-i18n";
import { useLang, useT } from "../i18n/use-lang";
import TechnologyIcon from "./technology-icon";
import styles from "./project-ring.module.css";

/*
 * Carrossel em roda (3D, só CSS transform) com os projetos que não estão na pilha de destaques.
 * - Arrastar (mouse ou dedo) gira a roda com embalo e para encaixada num cartão.
 * - Setas do teclado, botões ← → e o foco (Tab) também giram; sem mexer por ~3 s, gira sozinha
 *   (pausa com mouse ou foco no carrossel, nos controles ou no resumo).
 * - Um clique logo depois de arrastar não abre o projeto.
 * - Ao lado, o resumo do projeto que está de frente (muda junto com a roda).
 * - "Reduzir movimento": sem giro automático e sem embalo (pula direto para o cartão).
 */
const others = projects.filter((project) => !project.featured);
const COUNT = others.length;
const STEP = 360 / COUNT;

export default function ProjectRing() {
  const stageRef = useRef(null);
  const ringRef = useRef(null);
  const [front, setFront] = useState(0);
  const lang = useLang();
  const t = useT();
  const { categoryLabels, statusLabels } = useProjectLabels();
  const list = others.map((project) => localizeProject(project, lang));

  useEffect(() => {
    const stage = stageRef.current;
    const ring = ringRef.current;
    if (!stage || !ring) return undefined;
    const carousel = stage.closest("section");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = [...ring.children];
    let lastFront = -1;
    let radius = 300;
    let angle = 0;
    let target = 0;
    let velocity = 0;
    let dragging = false;
    let moved = 0;
    let lastX = 0;
    let lastInput = performance.now();
    let visible = false;
    let raf = 0;

    const measure = () => {
      const width = items[0]?.offsetWidth || 300;
      radius = width / 2 / Math.tan(Math.PI / COUNT) + 40;
      apply();
    };
    const apply = () => {
      ring.style.transform = `translateZ(${-radius}px) rotateY(${-angle}deg)`;
      items.forEach((item, index) => {
        const relative = ((index * STEP - angle) % 360 + 540) % 360 - 180; // -180..180, 0 = de frente
        const facing = Math.cos((relative * Math.PI) / 180);
        item.style.transform = `rotateY(${index * STEP}deg) translateZ(${radius}px)`;
        item.style.opacity = String(0.2 + 0.8 * Math.max(0, facing) ** 1.4);
        const front = Math.abs(relative) < STEP / 2;
        item.dataset.front = front ? "true" : "false";
        if (front && index !== lastFront) { lastFront = index; setFront(index); }
        item.style.pointerEvents = facing > 0.3 ? "" : "none";
      });
    };
    const snap = (value) => Math.round(value / STEP) * STEP;
    const go = (next) => {
      target = next;
      lastInput = performance.now();
      if (reduced) { angle = target; apply(); } else start();
    };

    const loop = (now) => {
      raf = 0;
      if (!dragging) {
        if (Math.abs(velocity) > 0.02) {
          angle += velocity;
          velocity *= 0.92;
          target = snap(angle + velocity * 10);
        } else {
          velocity = 0;
          // Não troca o projeto enquanto o visitante usa os controles ou lê o resumo.
          if (!reduced && visible && !carousel?.matches(":hover, :focus-within") && now - lastInput > 3000) {
            target = snap(target) + STEP;
            lastInput = now;
          }
          angle += (target - angle) * 0.09;
        }
      }
      apply();
      const settled = !dragging && Math.abs(target - angle) < 0.02 && velocity === 0;
      if (settled) angle = target;
      if (visible && !document.hidden && (!settled || !reduced)) raf = requestAnimationFrame(loop);
    };
    const start = () => { if (!raf && visible) raf = requestAnimationFrame(loop); };

    const down = (event) => {
      if (event.button !== 0) return;
      dragging = true;
      moved = 0;
      lastX = event.clientX;
      velocity = 0;
      // Captura no próprio link para que um clique curto continue abrindo o projeto.
      const capture = event.target.closest("a") ?? stage;
      capture.setPointerCapture?.(event.pointerId);
      start();
    };
    const move = (event) => {
      if (!dragging) return;
      const dx = event.clientX - lastX;
      lastX = event.clientX;
      moved += Math.abs(dx);
      const delta = -dx * (360 / (Math.PI * 2 * radius)) * 1.1;
      angle += delta;
      velocity = reduced ? 0 : delta;
      lastInput = performance.now();
      if (reduced) apply();
    };
    const up = () => {
      if (!dragging) return;
      dragging = false;
      target = snap(angle + velocity * 10);
      if (reduced) { angle = target; apply(); }
      lastInput = performance.now();
      start();
    };
    const click = (event) => { if (moved > 6) { event.preventDefault(); event.stopPropagation(); } };
    const key = (event) => {
      if (event.key === "ArrowRight") { event.preventDefault(); go(snap(target) + STEP); }
      if (event.key === "ArrowLeft") { event.preventDefault(); go(snap(target) - STEP); }
    };
    const goToIndex = (index) => {
      // Gira pelo caminho mais curto até o cartão escolhido.
      const current = snap(target);
      const relative = ((index * STEP - current) % 360 + 540) % 360 - 180;
      go(current + relative);
    };
    const focus = (event) => {
      const index = items.findIndex((item) => item.contains(event.target));
      if (index >= 0) goToIndex(index);
    };
    const buttons = (event) => {
      const button = event.target.closest("button");
      if (!button) return;
      if (button.dataset.ringIndex !== undefined) {
        goToIndex(Number(button.dataset.ringIndex));
      } else {
        go(snap(target) + Number(button.dataset.ringStep) * STEP);
      }
    };

    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) { lastInput = performance.now(); start(); } }, { rootMargin: "100px 0px" });
    observer.observe(stage);
    const resize = new ResizeObserver(measure);
    resize.observe(stage);
    measure();
    stage.addEventListener("pointerdown", down);
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerup", up);
    stage.addEventListener("pointercancel", up);
    stage.addEventListener("click", click, true);
    stage.addEventListener("keydown", key);
    stage.addEventListener("focusin", focus);
    const controls = stage.parentElement.querySelector("[data-ring-controls]");
    controls?.addEventListener("click", buttons);
    return () => {
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(raf);
      stage.removeEventListener("pointerdown", down);
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerup", up);
      stage.removeEventListener("pointercancel", up);
      stage.removeEventListener("click", click, true);
      stage.removeEventListener("keydown", key);
      stage.removeEventListener("focusin", focus);
      controls?.removeEventListener("click", buttons);
    };
  }, []);

  const current = list[front];
  return (
    <section className={styles.wrap} aria-labelledby="more-projects-title">
      <div className={styles.heading}>
        <h3 id="more-projects-title">{t(<>Mais <em>projetos</em></>, <>More <em>projects</em></>)}</h3>
        <p>{t("Arraste os cartões ou use as setas para explorar.", "Drag the cards or use the arrows to explore.")}</p>
      </div>
      <div className={styles.layout}>
        <div className={styles.wheel}>
          <div className={styles.stage} ref={stageRef} role="group" aria-roledescription={t("carrossel", "carousel")} aria-label={t("Mais projetos", "More projects")}>
            <ul className={styles.ring} ref={ringRef}>
              {list.map((project) => (
                <li className={styles.item} key={project.slug}>
                  <Link className={styles.card} href={`/projetos/${project.slug}`} draggable={false} aria-label={`${project.title}. ${t("Ver página do projeto.", "See the project page.")}`}>
                    <span className={styles.shot}>
                      {project.image
                        ? <Image src={project.image} alt="" width={720} height={450} sizes="(max-width: 760px) 68vw, (max-width: 1024px) 256px, (max-width: 1440px) 25vw, 360px" draggable={false} />
                        : <span className={styles.icons}>{project.technologies.slice(0, 4).map((id) => <TechnologyIcon technology={id} size="md" decorative key={id} />)}</span>}
                    </span>
                    <span className={styles.copy}>
                      <span className={styles.category}>{categoryLabels[project.category]}</span>
                      <strong>{project.title}</strong>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className={styles.controls} data-ring-controls="">
            <button className={styles.step} type="button" data-ring-step="-1" aria-label={t("Projeto anterior", "Previous project")}>←</button>
            <div className={styles.dots}>
              {list.map((project, index) => (
                <button type="button" data-ring-index={index} aria-current={index === front || undefined} aria-label={t(`Selecionar ${project.title}`, `Select ${project.title}`)} key={project.slug} />
              ))}
            </div>
            <button className={styles.step} type="button" data-ring-step="1" aria-label={t("Próximo projeto", "Next project")}>→</button>
          </div>
        </div>
        <article className={styles.summary} aria-live="polite" key={current.slug}>
          <div className={styles.summaryMeta}>
            <span>{categoryLabels[current.category]}</span>
            <span className={styles.status}>{statusLabels[current.status]}</span>
          </div>
          <h4>{current.title}</h4>
          <p>{current.description}</p>
          <div className={styles.summaryTech}>{current.technologies.slice(0, 6).map((id) => <TechnologyIcon className={styles.techPill} technology={id} size="sm" showLabel key={id} />)}</div>
          <Link className={styles.summaryLink} href={`/projetos/${current.slug}`}>{t("Ver o projeto", "See the project")} <span aria-hidden="true">→</span></Link>
        </article>
      </div>
    </section>
  );
}
