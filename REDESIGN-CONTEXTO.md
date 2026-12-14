# Contexto do redesign (branch `redesign`)

Arquivo para continuar o trabalho em outro computador. A pasta `.agents/` fica fora do git, então o que importa dela está aqui. Atualizado em 2026-12-14.

## Para começar no outro PC

```bash
git fetch origin
git checkout redesign
npm install        # o Lenis (scroll suave) entrou no package.json
npm run dev
```

- A `main` está intacta e é a versão publicada. O redesign vive só na branch `redesign`.
- Publicar = `npm run build` + `firebase deploy`. Um push não publica nada. Só publique quando o dono pedir.
- Se for usar Claude Code ou Codex, peça para ler este arquivo antes de mexer.

## O pedido

1. Analisar a landing page com as skills `landing-pages` e `frontend-design`, comparar com os sites de referência (matheusbeiruth, rodrigovincensi, profitize, jorgewebpro, snugwrld) e propor melhorias. O plano foi aprovado.
2. Aplicar tudo na branch `redesign`, sem mexer na `main`.
3. Depois ele pediu algo mais ousado, "igual aos portfólios com impacto", com a barra de cima que encolhe e continua na tela.
4. Ao ver o resultado, ele decidiu o que fica e o que volta (lista abaixo). O que ele não citou voltou a ser como era antes.

## O que ele aprovou (manter)

- **Fonte condensada Big Shoulders** (`--font-big`) nos títulos, em caixa-alta. O texto continua em Geist.
- **Uma palavra em laranja (vermelhão) por título**, marcada com `<em>`. Exemplo: "o que eu uso para tirar ideias do **papel**".
- **Sombras nos cartões.**
- **"Como eu trabalho"** em 4 cartões, cada um com uma telinha animada ([process-stage.js](app/components/process-stage.js)). A rolagem não fica presa nessa seção, ele não quer seção que prenda.
- **Barra de cima em pílula** que encolhe ao rolar e continua na tela ([nav-morph.js](app/components/nav-morph.js)).
- **Topo no modelo do jorgewebpro**:
  - no meio, o notebook 3D grande com um brilho atrás;
  - em cima à esquerda, o título "Desenvolvo sistemas e automatizo processos.", o texto curto e os botões;
  - embaixo à direita, "Ensino na **prática.**" grande, com uma linha sobre as aulas;
  - no computador o topo usa a tela inteira, até perto das bordas;
  - no celular é outro desenho, tudo em coluna.
- **Experiência** em cinco cartões baixos de cantos de 4 px e borda superior laranja. Cada ícone fica ao lado do número ou cargo, com uma descrição curta abaixo. A home destaca +2 anos em desenvolvimento web e Power BI, +4 anos dando aula desde os 18, +50 alunos formados, a experiência como ex-coordenador e o total de sites e apps no ar. Os contadores sobem de 0.
- **Scroll suave com Lenis**, só com mouse e desligado para quem pede menos movimento ([smooth-scroll.js](app/components/smooth-scroll.js)).

- **Títulos do topo** com o mesmo espaçamento de letras (de 1 a 2 px) e a mesma proporção entre linhas (1.06), que dá espaço ao acento de "prática". "Processos." e "prática." ficam em vermelhão.
- **Contato** com "Gostou do que viu? *Me chama.*" em duas linhas. O texto convida a conversar sobre projetos, aulas e propostas de trabalho.
- **Mais projetos** usa um painel único para a roda 3D e o resumo, capas maiores e indicadores clicáveis para escolher um projeto.
- **Desktop a partir de 1360 px** com seções mais largas na home e no catálogo, incluindo espaço para a navegação lateral. A lista de projetos tem duas colunas a partir de 1600 px. O tema claro da home e do catálogo usa superfícies em azul-gelo.
- **O notebook nunca passa por cima de nada.** No topo ele fica **no meio** (coluna central; as laterais têm a mesma largura, `--hero-side`) e o tamanho sai do palco. No voo ele passa por BAIXO de textos e cartões (canvas z-index 1 antes do `<main>`; o topo não isola camadas).

- **Sobre logo depois do topo**, no estilo da landing da Vivi: "Muito prazer, eu sou o Cauã.", 22 anos, aula desde os 18, ex-coordenador de escola de cursos profissionalizantes, três pontos com ícone. Menu na ordem Sobre, Projetos, Aulas.
- **Projetos em destaque**: título fixo abaixo da barra pílula e cartões com a altura da tela (cabem inteiros).
- **Voo do notebook**: passa por cima dos cartões (canvas z-index 5). Entre Tecnologias e Projetos espera fora da tela, embaixo, e entra subindo com Projetos.
- Cartão de sites mostra "+5 Sites no ar" (a conta real dá 6).
- O traço decorativo da lateral esquerda (body::before em globals.css) fica encostado na borda.

## O que ele NÃO quer

- Textos gigantes passando (marquee).
- Seção que prende a rolagem (pin).
- Manifesto gigante e a marca gigante no rodapé, que já foram removidos.
- Fundo preto. A paleta é azul-meia-noite com vermelhão.
- Numeração 01/02 quando não é uma sequência de verdade.
- Dois-pontos ou ponto e vírgula no meio do texto. Ele diz que dá "cara de IA".
- Texto que "parece uma máquina falando". Ele quer um tom humano e direto, com uma pitada de humor, mas técnico. Escreva pensando em aluno, cliente e recrutador.
- "Instrutor". Sempre use "professor".
- Dado, depoimento ou número inventado.

## Pendente (perguntar a ele)

- Os textos de **"Como eu trabalho"** e **"Perguntas comuns"** em [home-sections.js](app/home-sections.js) são rascunhos. Ele precisa confirmar.
- **Marcelo Fotógrafo e Psi Estela** entram no total de sites e apps quando tiverem endereços públicos confirmados. O contador inclui Cacau, nuCorre, Caixa para barbearias, o portfólio e os sites públicos da VA Festas e do May_Kon.
- A aprovação final do redesign, antes de levar para a `main` e publicar.

## Detalhes técnicos que pegam

- Tecnologias precisa continuar antes de Projetos. O voo do notebook 3D usa Tecnologias como gatilho das duas paradas.
- O lugar do notebook no topo é o `.heroVisual`, centralizado por margens e não por `transform`, porque o GSAP anima o transform dele na rolagem.
- O palco `.heroStage` usa `container-type: size` com `flex: 1 0 260px`. Com `min-height` no lugar da base, o Chrome dá `cqh = 0` e o notebook some (aconteceu em 1280x720).
- O título do topo entra letra por letra com SplitText (`[data-hero-line]`, em [home-motion.js](app/components/home-motion.js)). As máscaras têm uma folga para os acentos não serem cortados.
- O contador de números usa IntersectionObserver. Com ScrollTrigger ele disparava tarde no celular, porque o topo encolhe quando o notebook assume o lugar.
- A barra de ícones da direita some enquanto a página está no topo (`html[data-nav="top"]`, em `case-chrome.module.css`).
- O tema claro usa `:global(html[data-theme="light"])`, porque `.light` é uma classe com hash do módulo.
- A ordem da home e os mapas das pastas estão em [app/README.md](app/README.md) e [app/components/README.md](app/components/README.md).
