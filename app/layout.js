import { Big_Shoulders, Geist, Geist_Mono, Major_Mono_Display } from "next/font/google";
import FloatingWhatsApp from "./components/floating-whatsapp";
import { introScript } from "./components/intro-script";
import { langScript } from "./i18n/lang-script";
import LangSync from "./i18n/lang-sync";
import SiteIntro from "./components/site-intro";
import SmoothScroll from "./components/smooth-scroll";
import { themeScript } from "./components/theme-script";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Fonte da marca (BC e <bycauãzin/>), escolhida em 2026-11-25.
const brandFont = Major_Mono_Display({
  variable: "--font-brand",
  weight: "400",
  subsets: ["latin"],
});

// Títulos gigantes em caixa-alta (redesign 2026-12-14): condensada e pesada, só para display.
const condensed = Big_Shoulders({
  variable: "--font-condensed",
  subsets: ["latin"],
  weight: "variable",
  axes: ["opsz"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const ogImage = {
  url: "https://bycauazin.com.br/og-image.png", // gerada por brand/make-og-image.mjs
  width: 1200,
  height: 630,
  alt: "bycauãzin, desenvolvedor full-stack e professor: sistemas web, automação e dados",
};

export const metadata = {
  metadataBase: new URL("https://bycauazin.com.br"),
  title: "Cauã, desenvolvedor e professor | Sistemas, automação e dados",
  description: "Sistemas web, automações e painéis de dados para negócios que cansaram de trabalho repetido. E aulas particulares de programação e análise de dados.",
  openGraph: {
    title: "Cauã, desenvolvedor e professor | Sistemas, automação e dados",
    description: "Sistemas web, automações e painéis de dados para negócios que cansaram de trabalho repetido. E aulas particulares de programação e análise de dados.",
    url: "https://bycauazin.com.br",
    siteName: "Cauã | bycauãzin",
    images: [ogImage],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cauã, desenvolvedor e professor | Sistemas, automação e dados",
    description: "Sistemas web, automações e painéis de dados para negócios que cansaram de trabalho repetido. E aulas particulares de programação e análise de dados.",
    images: [ogImage],
  },
  icons: {
    icon: { url: "/logo-favicon.svg?v=3", type: "image/svg+xml" },
    shortcut: "/favicon.ico?v=3",
    apple: "/apple-touch-icon.png?v=2",
  },
};

export default function RootLayout({ children }) {
  return (
    // suppressHydrationWarning: os scripts do <head> podem trocar data-theme, data-lang e lang antes do React hidratar.
    // data-scroll-behavior="smooth": no Next 16, faz a troca de página ignorar a rolagem suave (vai direto ao topo).
    <html lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable} ${brandFont.variable} ${condensed.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: langScript }} />
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body><LangSync /><SmoothScroll /><SiteIntro />{children}<FloatingWhatsApp /></body>
    </html>
  );
}
