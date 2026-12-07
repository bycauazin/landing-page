"use client";

import TechnologyIcon from "./components/technology-icon";
import { L, useT } from "./i18n/use-lang";
import WhatsAppIcon from "./components/whatsapp-icon";
import { Icon } from "./projetos/[slug]/case-icons";
import homeStyles from "./page.module.css";
import cards from "./detail-cards.module.css";
import styles from "./private-lessons.module.css";

const topics = [
  { technology: "power-bi", label: "Power BI" },
  { technology: "python", label: "Python" },
  { technology: "javascript", label: "JavaScript" },
  { technology: "postgresql", label: "SQL / PostgreSQL" },
];

const resources = [
  {
    icon: "file",
    title: L("Materiais e apostilas", "Materials and handouts"),
    description: L("Material de apoio para acompanhar a aula e revisar o conteúdo depois.", "Support material to follow along in class and review the content afterwards."),
  },
  {
    icon: "check",
    title: L("Exercícios práticos", "Hands-on exercises"),
    description: L("Atividades para praticar o que foi explicado e tirar dúvidas durante a aula.", "Activities to practice what was explained and clear up questions during class."),
  },
  {
    icon: "code",
    title: L("Projetos dos alunos", "Student projects"),
    description: L("Você desenvolve projetos durante as aulas e reúne o que aprendeu em algo que pode mostrar.", "You build projects during the lessons and turn what you've learned into something you can show off."),
  },
];

export default function PrivateLessons() {
  const t = useT();
  return (
    <section className={styles.section} id="aulas" aria-labelledby="aulas-title" data-rail={t("Aulas particulares", "Private lessons")} data-rail-icon="learning">
      <div className={styles.overview}>
        <div>
          <p className={homeStyles.kicker}>{t("Aprenda na prática", "Learn by doing")}</p>
          <h2 id="aulas-title">{t(<>Aulas <em>particulares</em></>, <>Private <em>lessons</em></>)}</h2>
          <p className={styles.intro}>
            {t(
              "Sou o Cauã, professor e ex-coordenador de uma escola de cursos. Dou aulas de programação e análise de dados com exercícios e projetos feitos durante as aulas.",
              "I'm Cauã, a teacher and former coordinator at a training school. I teach programming and data analysis with exercises and projects built during class. Lessons are taught in Portuguese.",
            )}
          </p>
          <a
            className={homeStyles.buttonPrimary}
            href={t("https://wa.me/5521988120757?text=Oi%2C%20Cau%C3%A3%21%20Quero%20saber%20mais%20sobre%20as%20aulas%20particulares.", "https://wa.me/5521988120757?text=Hi%2C%20Cau%C3%A3%21%20I%27d%20like%20to%20know%20more%20about%20the%20private%20lessons.")}
            target="_blank"
            rel="noreferrer"
          >
            <WhatsAppIcon size={18} />
            {t("Conversar sobre as aulas", "Ask about the lessons")}
          </a>
        </div>

        <div className={styles.panel}>
          <h3>{t("O que eu ensino", "What I teach")}</h3>
          <ul className={styles.topics}>
            {topics.map(({ technology, label }) => (
              <li className={styles.topic} key={technology}>
                <TechnologyIcon technology={technology} decorative />
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={styles.details}>
        <h3>{t("O que faz parte das aulas", "What's included")}</h3>
        <ul className={cards.list}>
          {resources.map(({ icon, title, description }) => (
            <li className={cards.card} key={icon}>
              <span className={cards.icon}><Icon name={icon} /></span>
              <div>
                <h4>{t(title)}</h4>
                <p>{t(description)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
