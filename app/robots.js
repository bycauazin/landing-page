// robots.txt gerado no build (exportação estática): libera tudo e aponta o sitemap.
export const dynamic = "force-static";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://bycauazin.com.br/sitemap.xml",
    host: "https://bycauazin.com.br",
  };
}
