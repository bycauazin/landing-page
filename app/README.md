# app

A home usa [page.js](page.js), [page.module.css](page.module.css) e os [componentes compartilhados](components/README.md). [layout.js](layout.js) e [globals.css](globals.css) definem a estrutura e os temas. O [catálogo](projetos/README.md) usa os dados de [projects.js](data/projects.js).

O site tem português e inglês (seletor PT | EN no cabeçalho; [i18n/](i18n/README.md)). Os textos em inglês ficam ao lado dos em português, com `t("pt", "en")`.

A marca visível é **bycauãzin** no site e nos metadados. Consulte o [guia da marca](../brand/README.md#nome-e-abreviação) para a grafia da assinatura e dos endereços.

## Contato e WhatsApp

[data/contact.js](data/contact.js) guarda o número, as mensagens prontas do WhatsApp (topo, botão flutuante, contato e páginas de projeto, em PT e EN) os links do GitHub, do LinkedIn e do Instagram e o e-mail (`EMAIL`, mostrado no Contato com `mailto:`). Monte os links com `whatsappLink(texto)`, que usa `encodeURIComponent`. A mensagem das aulas continua em [private-lessons.js](private-lessons.js).

## SEO

[robots.js](robots.js) e [sitemap.js](sitemap.js) geram `robots.txt` e `sitemap.xml` no build (home, catálogo e cada `/projetos/<slug>/`). [not-found.js](not-found.js) vira `404.html`, que o Firebase Hosting serve para endereços que não existem. Título e descrição do site ficam em `SITE_TITLE` e `SITE_DESCRIPTION` de [layout.js](layout.js), repetidos no Open Graph e no Twitter.

## Tamanhos de letra

A escala única fica no `:root` de [globals.css](globals.css): `--fs-section` (título de seção), `--fs-card` (título de cartão ou projeto), `--fs-lead` (subtítulo, lead e perguntas), `--fs-body` (texto) e `--fs-caption` (legenda). Use só essas variáveis nas seções; o título do topo e os números dos cartões têm tamanho próprio. Em telas de até 920 px de altura, as seções têm 88 px de folga em cima e embaixo.

## Título da home

O topo é um bloco só no HTML para todas as telas (um único `<h1>` e um único bloco de números) em [page.js](page.js): identificação “Cauã · desenvolvedor & professor”, título, descrição, indicação de projetos, números e “Ensino na prática”. Só o layout muda: no PC são três colunas com o notebook no meio; no celular, uma coluna na ordem título → números → “Ensino na prática” → notebook, sobre a foto de fundo `.heroMobileBg`. Em desktop, os títulos têm tamanhos próprios que se ajustam à largura e à altura da tela em [page.module.css](page.module.css), com “Ensino na prática” maior. Cada título tem um destaque em vermelhão. Confira a entrada dos títulos em desktop e a quebra em tela estreita.

O topo tem os botões “Ver projetos” (âncora para #projetos) e “Falar no WhatsApp”, sempre numa linha (pedido do usuário): `.heroActions` é o container `actions`; o WhatsApp vira “WhatsApp” abaixo de 350 px (380 px em inglês). GitHub, LinkedIn e Instagram ficam embaixo do texto de “Ensino na prática”, alinhados à direita (`.heroSocials`). A etiqueta “Cauã · desenvolvedor & professor” só aparece no celular: no PC o notebook do meio já mostra nome e função. Confira de 320 a 1920 px em PT e EN. O `<h1>` “Criação de sites, sistemas e automações.” (no PC em três linhas: “Criação de / sites, sistemas / e automações.”, escolha do usuário; a letra é limitada pela largura da coluna, `--title-em` por idioma em `.heroTop`; cada `[data-hero-line]` tem um texto só, por isso “e” e “automações.” são duas peças em `.heroLineRow`) tem a frase inteira no `aria-label` e no HTML (as letras animadas ficam com `aria-hidden`). No celular o título quebra entre palavras e os cartões ficam compactos, para os botões e os números caberem na primeira tela (375×812 e 390×844; em celulares baixos, até 780 px de altura, como 360×740 e 375×667, o topo e os cartões ficam mais compactos). O botão “Chamar no WhatsApp” fica no cabeçalho. Abaixo de 981 px ele mostra só o ícone e mantém o nome acessível. Até 480 px a marca aparece só com o símbolo para acomodar os controles.

## Barra lateral

A home, o catálogo e os estudos de caso usam [a barra lateral](projetos/[slug]/case-rail.js) à direita para mostrar a seção atual e navegar pela página quando há espaço. Os atributos `data-rail` e `data-rail-icon` definem o nome e o ícone de cada parada. O circuito decorativo fica à esquerda e é definido em [globals.css](globals.css).

## Aulas particulares

Ordem da home (redesign 2026-12-14): topo em três colunas independentes, laterais da mesma largura (`--hero-side`), no modelo que o usuário mostrou (à esquerda o título em caixa-alta na fonte condensada Big Shoulders, `--font-big`, com "processos." em vermelhão, uma descrição de sites, painéis e ferramentas e a indicação de projetos; no meio, exatamente no centro, o palco do notebook 3D (`.heroStage`, o tamanho dele sai do palco por container query, então não encosta no texto) e, embaixo dele, cinco cartões compactos e centralizados com a experiência em desenvolvimento e docência, os alunos formados, a experiência em coordenação e o total de sites e apps no ar; à direita, embaixo, "Ensino na prática." e uma linha sobre as aulas). No computador o topo e a barra de cima vão até perto das bordas (`--edge` e `--header-w`) e a barra de ícones da direita some enquanto a página está no topo (case-chrome.module.css), **Tecnologias** (com os cartões de serviços), **Projetos em destaque** (pilha de destaques e carrossel “Mais projetos” com controles de seleção), **Como eu trabalho** em cartões com telinhas animadas ([process-stage.js](components/process-stage.js), sem prender a rolagem), **Aulas particulares**, Sobre (a frase acende palavra por palavra), **Perguntas comuns** e Contato. Cada título de seção tem uma palavra em vermelhão no `<em>`. Números e perguntas ficam em [home-sections.js](home-sections.js); os números são reais (passados pelo usuário), não troque sem ele. Em desktop, o notebook desce em diagonal, atrás dos títulos, linhas e cartões, até pousar ao lado dos títulos de Tecnologias e Projetos em destaque. Em Projetos o pouso é menor e mais à esquerda, para não encostar no cabeçalho, nos cartões nem na barra lateral. Em Tecnologias, “Mostrar tudo” fica abaixo do título na coluna esquerda em telas largas. Confira as duas paradas e o encaixe dos títulos em desktop, além da parada de Tecnologias no celular.

Os cartões de serviços em **Tecnologias** e os de materiais em **Aulas particulares** usam [detail-cards.module.css](detail-cards.module.css). São colunas abertas, sem caixa: linha fina em cima com um traço da cor de destaque, ícone solto, título e texto. Na faixa de experiência, o [ícone temático](projetos/[slug]/case-icons.js) fica ao lado do número ou cargo, com o descritivo curto logo abaixo. A faixa tem cinco colunas quando há espaço. Em telas estreitas, o total de sites ocupa uma faixa própria. A contagem soma endereços públicos do catálogo e sites publicados fora dele, por domínio.

Use `npm run lint` e `npm run build` para validar. Confira a seção em tela estreita, nos dois temas e na home exportada em `out/index.html`.

Em telas a partir de 1360 px, as seções da home e do catálogo compartilham a largura `--desktop-content` em [page.module.css](page.module.css). Ela reserva espaço para a navegação lateral. A faixa de experiência ocupa uma linha que atravessa as três colunas da hero. No tema claro, a home e o catálogo usam fundo e superfícies em azul-gelo.

Nas tecnologias da home, teste **Mostrar tudo** e **Voltar ao carrossel**. Em telas estreitas, as categorias expandidas devem ocupar uma coluna.

## Cartões de experiência

Textos em [home-sections.js](home-sections.js) (números reais, passados pelo usuário): na ordem recrutador > cliente > aluno (pedido do usuário), com ícone e número e legenda curta, de duas ou três palavras: +4 (Anos de experiência), Full stack (Front-end e back-end), +5 (Projetos no ar), Ex-coordenador (Escola de cursos / profissionalizantes, quebra escrita no texto) e +50 (Alunos formados). Os números aparecem já no valor final. Toda legenda cabe numa linha (`nowrap`); cada uma leva sua largura medida em em (`em` em `proof`, vira `--em`), e a letra só diminui se aquela legenda não couber no cartão. “Full stack” e “Ex-coordenador” têm o mesmo tamanho, calculado pela largura medida do cargo mais longo (`--rem`, por idioma), e nunca passam de ~3/4 do número; a linha do ícone com o número e a legenda ficam, cada uma, no meio do cartão. Visual: cantos de 10 px e pontas da faixa com 22 px (no celular, os quatro cantos de fora do bloco), degradê leve, traço vermelhão curto no alto e leve subida no hover. No PC, número até 44 px e legenda até 15 px. Cada cartão é um container (`container-type`), e a faixa é o container `proof`: use `@container proof (...)` para regras de largura da faixa. “Ex-coordenador” e “Full stack” nunca quebram: o tamanho sai da largura do cartão. Todos têm a mesma altura (`grid-auto-rows: 1fr`), com cinco colunas no PC e duas no celular. Em cada cartão, ícone, número e legenda começam na mesma linha à esquerda e o bloco fica no meio do cartão; No celular, o último cartão ocupa a linha inteira. Confira de 360 a 1920 px, em PT e EN.

## Entrada de Quem sou eu

O cartão do vídeo, o título, os parágrafos e a lista entram conforme chegam à tela. Confira a rolagem em desktop e no celular, onde o texto vem depois do vídeo, e com a preferência de movimento reduzido. Os gatilhos ficam em [home-motion.js](components/home-motion.js) e [scrub-words.js](components/scrub-words.js).
