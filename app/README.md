# app

A home usa [page.js](page.js), [page.module.css](page.module.css) e os [componentes compartilhados](components/README.md). [layout.js](layout.js) e [globals.css](globals.css) definem a estrutura e os temas. O [catálogo](projetos/README.md) usa os dados de [projects.js](data/projects.js).

O site tem português e inglês (seletor PT | EN no cabeçalho; [i18n/](i18n/README.md)). Os textos em inglês ficam ao lado dos em português, com `t("pt", "en")`.

A marca visível é **bycauãzin** no site e nos metadados. Consulte o [guia da marca](../brand/README.md#nome-e-abreviação) para a grafia da assinatura e dos endereços.

## Título da home

Edite a identificação “Cauã, desenvolvedor e professor” e o título principal em [page.js](page.js). A linha em destaque fica no elemento `<em>`: é a única ênfase colorida da página (nos títulos de seção o `<em>` fica da cor do texto). Os rótulos acima dos títulos ficam em frase normal, sem caixa-alta. Confira a quebra do título em tela estreita.

## Barra lateral

A home, o catálogo e os estudos de caso usam [a barra lateral](projetos/[slug]/case-rail.js) à direita para mostrar a seção atual e navegar pela página quando há espaço. Os atributos `data-rail` e `data-rail-icon` definem o nome e o ícone de cada parada. O circuito decorativo fica à esquerda e é definido em [globals.css](globals.css).

## Aulas particulares

Ordem da home (redesign 2026-12-14): topo em dois cantos, no modelo que o usuário mostrou (em cima à esquerda o título em caixa-alta na fonte condensada Big Shoulders, `--font-big`, o texto curto e os botões; no meio o notebook 3D grande com brilho atrás; embaixo à direita "Ensino na prática." e uma linha sobre as aulas), cartão de vidro com os números logo abaixo do topo. No computador o topo e a barra de cima vão até perto das bordas (`--edge`/`--header-w`, só na home) e a barra de ícones da direita some enquanto a página está no topo (case-chrome.module.css), **Tecnologias** (com os cartões de serviços), **Projetos em destaque** (pilha + roda "Mais projetos"), **Como eu trabalho** em cartões com telinhas animadas ([process-stage.js](components/process-stage.js), sem prender a rolagem), **Aulas particulares**, Sobre (a frase acende palavra por palavra), **Perguntas comuns** e Contato. Cada título de seção tem uma palavra em vermelhão no `<em>`. Números e perguntas ficam em [home-sections.js](home-sections.js); os números são reais (passados pelo usuário), não troque sem ele. Tecnologias continua antes de Projetos porque o voo do notebook usa Tecnologias como gatilho das duas paradas.

Os cartões de serviços em **Tecnologias** e os de materiais em **Aulas particulares** usam [detail-cards.module.css](detail-cards.module.css). São colunas abertas, sem caixa: linha fina em cima com um traço da cor de destaque, ícone solto, título e texto. Os cartões da home usam cantos de 6 a 10px (o usuário achou os cantos muito arredondados "cara de IA"); só botões e etiquetas continuam em pílula.

Use `npm run lint` e `npm run build` para validar. Confira a seção em tela estreita, nos dois temas e na home exportada em `out/index.html`.

Nas tecnologias da home, teste **Mostrar tudo** e **Voltar ao carrossel**. Em telas estreitas, as categorias expandidas devem ocupar uma coluna.
