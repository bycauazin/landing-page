# Dados do portfólio

[projects.js](projects.js) reúne títulos, resumos, tecnologias e dados usados nos cartões do catálogo e nas páginas dos projetos. Descreva o contexto profissional de forma genérica e use dados fictícios nas demonstrações.

Os textos em inglês ficam em [projects-en.js](projects-en.js), com os mesmos campos e listas na mesma ordem; ao mudar um texto em `projects.js`, mude lá também. [projects-i18n.js](projects-i18n.js) junta os dois e entrega os projetos no idioma atual (`useProjects()`, `useProject(slug)`, `useProjectLabels()`). Mais em [../i18n/README.md](../i18n/README.md).

O título visível “Portfólio bycauãzin” usa a grafia da marca. O identificador e a rota usam `portfolio-bycauazin`.

Valide as alterações com `npm run lint` e `npm run build` e confira o [catálogo e os estudos de caso](../projetos/README.md).
