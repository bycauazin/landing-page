import { projects } from "./data/projects";

// sitemap.xml gerado no build: home, catálogo e cada página /projetos/<slug>/ (as mesmas de generateStaticParams).
// Os endereços terminam com "/" porque next.config.mjs usa trailingSlash.
export const dynamic = "force-static";

const SITE = "https://bycauazin.com.br";

export default function sitemap() {
  const now = new Date();
  return [
    { url: `${SITE}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE}/projetos/`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    ...projects.map((project) => ({
      url: `${SITE}/projetos/${project.slug}/`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: project.featured ? 0.7 : 0.5,
    })),
  ];
}
