"use client";

import { useT } from "../i18n/use-lang";
import WhatsAppIcon from "./whatsapp-icon";
import styles from "./floating-whatsapp.module.css";

export default function FloatingWhatsApp() {
  const t = useT();
  return (
    <a
      className={styles.button}
      href="https://wa.me/5521988120757"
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
