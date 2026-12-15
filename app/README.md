# app

A home usa [page.js](page.js), [page.module.css](page.module.css) e os [componentes compartilhados](components/README.md). [layout.js](layout.js) e [globals.css](globals.css) definem a estrutura e os temas. O [catálogo](projetos/README.md) usa os dados de [projects.js](data/projects.js).

O site tem português e inglês (seletor PT | EN no cabeçalho; [i18n/](i18n/README.md)). Os textos em inglês ficam ao lado dos em português, com `t("pt", "en")`.

A marca visível é **bycauãzin** no site e nos metadados. Consulte o [guia da marca](../brand/README.md#nome-e-abreviação) para a grafia da assinatura e dos endereços.

## Título da home

O topo em desktop começa pelo título e pela descrição de landing pages, sistemas web, dashboards, automação e integração em [page.js](page.js). O topo do celular exibe a identificação “Cauã · desenvolvedor & professor”. Em desktop, os títulos têm tamanhos próprios que se ajustam à largura e à altura da tela em [page.module.css](page.module.css), com “Ensino na prática” maior. Cada título tem um destaque em vermelhão. Confira a entrada dos títulos em desktop e a quebra em tela estreita.

“Projetos mais abaixo” aparece no topo como texto com seta. O botão “Chamar no WhatsApp” abre o contato pelo cabeçalho. Abaixo de 981 px o botão mostra o ícone e mantém o nome acessível. Até 480 px a marca aparece só com o símbolo para acomodar os controles. Confira a indicação no topo e os controles do cabeçalho em desktop e no celular.

## Barra lateral

A home, o catálogo e os estudos de caso usam [a barra lateral](projetos/[slug]/case-rail.js) à direita para mostrar a seção atual e navegar pela página quando há espaço. Os atributos `data-rail` e `data-rail-icon` definem o nome e o ícone de cada parada. O circuito decorativo fica à esquerda e é definido em [globals.css](globals.css).

## Aulas particulares

Ordem da home (redesign 2026-12-14): topo em três colunas independentes, laterais da mesma largura (`--hero-side`), no modelo que o usuário mostrou (à esquerda o título em caixa-alta na fonte condensada Big Shoulders, `--font-big`, com "processos." em vermelhão, uma descrição de sites, painéis e ferramentas e a indicação de projetos; no meio, exatamente no centro, o palco do notebook 3D (`.heroStage`, o tamanho dele sai do palco por container query, então não encosta no texto) e, embaixo dele, cinco cartões compactos e centralizados com a experiência em desenvolvimento e docência, os alunos formados, a experiência em coordenação e o total de sites e apps no ar; à direita, embaixo, "Ensino na prática." e uma linha sobre as aulas). No computador o topo e a barra de cima vão até perto das bordas (`--edge` e `--header-w`) e a barra de ícones da direita some enquanto a página está no topo (case-chrome.module.css), **Tecnologias** (com os cartões de serviços), **Projetos em destaque** (pilha de destaques e carrossel “Mais projetos” com controles de seleção), **Como eu trabalho** em cartões com telinhas animadas ([process-stage.js](components/process-stage.js), sem prender a rolagem), **Aulas particulares**, Sobre (a frase acende palavra por palavra), **Perguntas comuns** e Contato. Cada título de seção tem uma palavra em vermelhão no `<em>`. Números e perguntas ficam em [home-sections.js](home-sections.js); os números são reais (passados pelo usuário), não troque sem ele. Em desktop, o notebook desce em diagonal, atrás dos títulos, linhas e cartões, até pousar ao lado dos títulos de Tecnologias e Projetos em destaque. Em Projetos o pouso é menor e mais à esquerda, para não encostar no cabeçalho, nos cartões nem na barra lateral. Em Tecnologias, “Mostrar tudo” fica abaixo do título na coluna esquerda em telas largas. Confira as duas paradas e o encaixe dos títulos em desktop, além da parada de Tecnologias no celular.

Os cartões de serviços em **Tecnologias** e os de materiais em **Aulas particulares** usam [detail-cards.module.css](detail-cards.module.css). São colunas abertas, sem caixa: linha fina em cima com um traço da cor de destaque, ícone solto, título e texto. Na faixa de experiência, o [ícone temático](projetos/[slug]/case-icons.js) fica ao lado do número ou cargo, com o descritivo curto logo abaixo. A faixa tem cinco colunas quando há espaço. Em telas estreitas, o total de sites ocupa uma faixa própria. A contagem soma endereços públicos do catálogo e sites publicados fora dele, por domínio.

Use `npm run lint` e `npm run build` para validar. Confira a seção em tela estreita, nos dois temas e na home exportada em `out/index.html`.

Em telas a partir de 1360 px, as seções da home e do catálogo compartilham a largura `--desktop-content` em [page.module.css](page.module.css). Ela reserva espaço para a navegação lateral. A faixa de experiência ocupa uma linha que atravessa as três colunas da hero. No tema claro, a home e o catálogo usam fundo e superfícies em azul-gelo.

Nas tecnologias da home, teste **Mostrar tudo** e **Voltar ao carrossel**. Em telas estreitas, as categorias expandidas devem ocupar uma coluna.

## Cartões de experiência

Os descritivos começam com maiúscula nos dois idiomas e ficam em [home-sections.js](home-sections.js). [home-sections.module.css](home-sections.module.css) centraliza a unidade “anos” ao lado do número e os descritivos na largura dos cartões. A idade em que comecei a dar aula aparece em “Quem sou eu”, em [page.js](page.js). Confira o alinhamento e se “Sites e dashboards” e “Como professor” ficam em uma linha em desktop e no celular.

## Entrada de Quem sou eu

O cartão do vídeo, o título, os parágrafos e a lista entram conforme chegam à tela. Confira a rolagem em desktop e no celular, onde o texto vem depois do vídeo, e com a preferência de movimento reduzido. Os gatilhos ficam em [home-motion.js](components/home-motion.js) e [scrub-words.js](components/scrub-words.js).
