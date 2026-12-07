# app/i18n

Idioma do site (português e inglês) e a troca "em círculo" usada pelo idioma e pelo tema.

## Onde começar

- [use-lang.js](use-lang.js): `useLang()` (pt ou en), `useT()` e `L()`. Nos componentes: `const t = useT();` e `t("Olá", "Hello")`. Em listas fora do componente, use `L("Olá", "Hello")` e resolva com `t(item)`. A escolha fica no `localStorage` (`lang`) e vira `data-lang` no `<html>`, no mesmo molde do tema.
- [lang-script.js](lang-script.js): script do `<head>` (entra pelo [layout](../layout.js)). Ordem: `?lang=en|pt` no endereço (fica salvo), escolha salva, idioma do navegador (português → pt, o resto → en). Em inglês, marca `data-lang-pending` e o CSS esconde a página até o React trocar os textos (o HTML exportado é em português); se o JavaScript falhar, libera em 2,5 s.
- [lang-sync.js](lang-sync.js): fica no layout. Tira o `data-lang-pending`, ajusta `lang` do `<html>` e o título da aba em cada idioma (o Next reescreve o título em português depois da hidratação; um observador do `<head>` corrige).
- [lang-toggle.js](lang-toggle.js) + [lang-toggle.module.css](lang-toggle.module.css): pílula PT | EN do cabeçalho (home, `/projetos` e estudos de caso).
- [view-transition.js](view-transition.js): `revealFrom(event, update)`, a troca do Telegram (circular reveal). Usa a View Transitions API: a versão nova aparece num círculo que cresce a partir do botão clicado. Sem a API ou com "reduzir movimento", troca na hora. O CSS (`html[data-reveal]::view-transition-*`) está em [globals.css](../globals.css).

## Onde ficam os textos

- Textos dos componentes: ao lado do português, com `t("pt", "en")`.
- Dados dos projetos: [projects-en.js](../data/projects-en.js) espelha os campos de texto de [projects.js](../data/projects.js) (listas na mesma ordem). [projects-i18n.js](../data/projects-i18n.js) junta os dois (`useProjects()`, `useProject(slug)`, `useProjectLabels()`). Ao mudar um texto em `projects.js`, mude também em `projects-en.js`.
- A abertura (site-intro) aparece antes do React: os dois idiomas vão no HTML (`data-pt` / `data-en`) e o CSS mostra o certo.
- A tela do notebook 3D (canvas) lê `data-lang` e redesenha ao trocar.

## Regras

- Os ícones que saem do texto (`iconFor` em [case-icons.js](../projetos/[slug]/case-icons.js)) têm palavras nos dois idiomas. Nos estudos de caso, os títulos de seção usam o texto em português para escolher o ícone (`SectionHeading` com `L()`).
- Ficam em português: as fotos de tela dos apps, a demonstração do painel em `public/demos/`, os trechos de código (inclusive as medidas DAX) e o vídeo do Instagram (sem legenda).
- Metadados exportados (SEO, prévia de link) continuam em português.

Sem testes automatizados: `npm run lint`, `npm run build` e conferir as páginas com `?lang=en`.
