# Estudos de caso

[page.js](page.js) associa as rotas aos estudos de caso; as páginas geradas pelos dados (Cacau, nuCorre, portfólio, projeto em desenvolvimento) ficam em [project-view.js](project-view.js). Edite o texto visível no arquivo `*-case.js` correspondente, nos dois idiomas (`t("pt", "en")`, ver [../../i18n/README.md](../../i18n/README.md)), e confira se o resumo em [projects.js](../../data/projects.js) e em [projects-en.js](../../data/projects-en.js) descreve a mesma solução. Preserve os links das páginas e descreva o problema, a contribuição e o resultado com contexto genérico e dados demonstrativos.

[case-hero.js](case-hero.js) é o topo padrão (categoria, status, título, tecnologias com ícone e tela numa moldura de navegador), usado pelas páginas geradas e pelos cases de remoção de acesso, exportação Excel e dashboard de vendas. Sem print real, a moldura recebe uma tela recriada de [hero-screens.js](hero-screens.js), com dados fictícios. Tecnologia nova entra em `technologies` de [projects.js](../../data/projects.js).

O case do Planner abre a demonstração em [public/demos/](../../../public/demos/README.md) com o mesmo botão (`liveLink`) das páginas geradas.

A marca nos rodapés é **bycauãzin**. Os endereços seguem os identificadores cadastrados em [projects.js](../../data/projects.js).

[case-rail.js](case-rail.js) desenha a navegação lateral dos estudos de caso, da [home](../../page.js) e do [catálogo](../../components/projects-page.js). Sem `fitSelector`, mede a folga a partir da primeira seção. [case-chrome.module.css](case-chrome.module.css) posiciona a barra à direita, e [globals.css](../../globals.css) posiciona o circuito à esquerda.

[case-icons.js](case-icons.js) fornece os ícones em traço da navegação, dos estudos de caso e dos [cartões de experiência da home](../../home-sections.js).

Use `npm run lint` e `npm run build` e confira as páginas exportadas em `out/projetos/`.
