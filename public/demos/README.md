# Demonstrações

Páginas HTML independentes, com dados fictícios, servidas como estão em `bycauazin.com.br/demos/`. O Next.js só copia os arquivos para `out/demos/`.

- [gestao-de-tarefas.html](gestao-de-tarefas.html): painel Gestão de Tarefas, ligado ao [case do Planner](../../app/projetos/[slug]/planner-power-bi-case.js). Os dados vêm de um script no próprio HTML, que responde ao `fetch` com dados gerados no navegador. Abra com `#conformidade` para começar na visão Conformidade.
- [og-gestao-de-tarefas.png](og-gestao-de-tarefas.png): prévia de compartilhamento (1200 × 630) da demonstração.

Regras: não mude o visual nem o código da demonstração. A única adição ao original são as tags de prévia (`description`, `og:*` e `twitter:*`) no `<head>`, com endereços absolutos. A página precisa funcionar com a CSP de [firebase.json](../../firebase.json): sem fontes, scripts ou chamadas externas.

Para conferir, rode `npm run build` na raiz e veja `out/demos/`. A capa do case ([planner-power-bi.jpg](../project-images/planner-power-bi.jpg)) é um recorte 16:10 da mesma visão.
