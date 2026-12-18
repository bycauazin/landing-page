# Dados do portfólio

[projects.js](projects.js) reúne títulos, resumos, tecnologias e dados usados nos cartões do catálogo e nas páginas dos projetos. Descreva o contexto profissional de forma genérica e use dados fictícios nas demonstrações.

Os textos em inglês ficam em [projects-en.js](projects-en.js), com os mesmos campos e listas na mesma ordem; ao mudar um texto em `projects.js`, mude lá também. [projects-i18n.js](projects-i18n.js) junta os dois e entrega os projetos no idioma atual (`useProjects()`, `useProject(slug)`, `useProjectLabels()`). Mais em [../i18n/README.md](../i18n/README.md).

O título visível “Portfólio bycauãzin” usa a grafia da marca. O identificador e a rota usam `portfolio-bycauazin`.

[contact.js](contact.js) reúne o WhatsApp (número e mensagens prontas), GitHub, LinkedIn e Instagram.

Destaques da home (`featured` e `featuredOrder`), na ordem pedida em 2026-12-18: VA Festas, Caixa para barbearias, Cacau e Automação de tarefas. O VA Festas é cliente pagante; os textos dele são um rascunho montado a partir de `../landing-page-va-festas` e as telas foram capturadas do site no ar (`public/project-images/va-festas/`).

Valide as alterações com `npm run lint` e `npm run build` e confira o [catálogo e os estudos de caso](../projetos/README.md).
