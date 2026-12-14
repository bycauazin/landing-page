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
- **Números reais** num cartão de vidro logo abaixo do topo: "desde os 18 dando aula" (também foi coordenador de uma escola de cursos), "50+ alunos que eu já formei" e "5+ projetos no ar". Os contadores sobem de 0. São mais de 100 alunos, mas ele quis mostrar 50.
- **Scroll suave com Lenis**, só com mouse e desligado para quem pede menos movimento ([smooth-scroll.js](app/components/smooth-scroll.js)).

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
- **Qual é o 5º projeto no ar?** O catálogo marca só 4 como "no-ar" (Cacau, nuCorre, Caixa para barbearias e o portfólio).
- A aprovação final do redesign, antes de levar para a `main` e publicar.

## Detalhes técnicos que pegam

- Tecnologias precisa continuar antes de Projetos. O voo do notebook 3D usa Tecnologias como gatilho das duas paradas.
- O lugar do notebook no topo é o `.heroVisual`, centralizado por margens e não por `transform`, porque o GSAP anima o transform dele na rolagem.
- O título do topo entra letra por letra com SplitText (`[data-hero-line]`, em [home-motion.js](app/components/home-motion.js)). As máscaras têm uma folga para os acentos não serem cortados.
- O contador de números usa IntersectionObserver. Com ScrollTrigger ele disparava tarde no celular, porque o topo encolhe quando o notebook assume o lugar.
- A barra de ícones da direita some enquanto a página está no topo (`html[data-nav="top"]`, em `case-chrome.module.css`).
- O tema claro usa `:global(html[data-theme="light"])`, porque `.light` é uma classe com hash do módulo.
- A ordem da home e os mapas das pastas estão em [app/README.md](app/README.md) e [app/components/README.md](app/components/README.md).
