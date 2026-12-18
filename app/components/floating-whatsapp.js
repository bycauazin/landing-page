"use client";

import { usePathname } from "next/navigation";
import { getProject } from "../data/projects";
import { localizeProject } from "../data/projects-i18n";
import { projectMessage, whatsappLink, whatsappMessages } from "../data/contact";
import { useLang, useT } from "../i18n/use-lang";
import WhatsAppIcon from "./whatsapp-icon";
import styles from "./floating-whatsapp.module.css";

// Botão flutuante do WhatsApp (no layout, em todas as páginas). A mensagem pronta muda com a página:
// numa página de projeto cita o projeto ("Vi o projeto Cacau no seu site..."); no resto, é a de dúvida.
export default function FloatingWhatsApp() {
  const t = useT();
  const lang = useLang();
  const slug = usePathname()?.match(/^\/projetos\/([^/]+)/)?.[1];
  const project = slug ? localizeProject(getProject(slug), lang) : null;
  // nome curto: a parte antes dos dois-pontos ("Cacau: controle financeiro" → "Cacau")
  const message = project ? projectMessage(project.title.split(":")[0].trim()) : whatsappMessages.floating;
  return (
    <a
      className={styles.button}
      href={whatsappLink(t(message))}
      target="_blank"
      rel="noreferrer"
      aria-label={t("Conversar com Cauã pelo WhatsApp", "Chat with Cauã on WhatsApp")}
      title={t("Conversar pelo WhatsApp", "Chat on WhatsApp")}
    >
      <WhatsAppIcon size={25} />
      <span>WhatsApp</span>
    </a>
  );
}
