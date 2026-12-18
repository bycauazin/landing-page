import Link from "next/link";
import BrandLogo from "./components/brand-logo";
import WhatsAppIcon from "./components/whatsapp-icon";
import { whatsappLink, whatsappMessages } from "./data/contact";
import styles from "./not-found.module.css";

// Página 404 (no build vira out/404.html, que o Firebase Hosting serve para qualquer endereço que não existe).
export const metadata = {
  title: "Página não encontrada | Cauã",
  description: "Essa página não existe ou mudou de endereço.",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className={styles.page}>
      <Link className={styles.brand} href="/" aria-label="Voltar ao início"><BrandLogo size={56} /></Link>
      <p className={styles.code} aria-hidden="true">404</p>
      <h1 className={styles.title}>Essa página <em>sumiu.</em></h1>
      <p className={styles.text}>O endereço pode ter mudado ou estar com um errinho de digitação. Volte ao início ou me chama no WhatsApp que eu te ajudo.</p>
      <div className={styles.actions}>
        <Link className={styles.primary} href="/">Voltar ao início</Link>
        <a className={styles.secondary} href={whatsappLink(whatsappMessages.floating.pt)} target="_blank" rel="noreferrer"><WhatsAppIcon size={19} /> Falar no WhatsApp</a>
      </div>
    </main>
  );
}
