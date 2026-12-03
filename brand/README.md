# brand

Modelo da logo **bycauãzin** (fita em espiral, estilo adesivo, sem fundo). É a logo oficial, usada em todos os projetos; só as três cores mudam de projeto para projeto.

## As três cores

| Parte | O que é | bycauãzin, tema escuro | bycauãzin, tema claro |
| --- | --- | --- | --- |
| Contorno | borda grossa em volta (o "adesivo") | `#E4F0F6` | `#0B2E43` |
| Fita | a fita em espiral | `#0B2E43` | `#E4F0F6` |
| Interior | o lado de dentro da fita | `#FF4F31` | `#FF4F31` |

No tema claro o contorno e a fita trocam de cor: contorno escuro com fita escura viraria uma mancha só. Sem quadrado atrás; se um dia tiver, ele usa a cor do tema da página, nunca branco fixo.

## Nome e abreviação

Escolhidos em 2026-11-25 na página de opções de marca: **Major Mono Display** (Google Fonts) para os dois.

- Nome visível: `<bycauãzin/>`. "by" na cor de destaque, `<` e `/>` com 50% de opacidade, "cauãzin" na cor do texto. Domínios, URLs, identificadores e nomes de usuário continuam com `bycauazin`.
- Abreviação: `BC`, com o B na cor de destaque.
- No site: componente [../app/components/brand-name.js](../app/components/brand-name.js); a fonte entra no [layout](../app/layout.js) como `--font-brand`.
- **Espessura no cabeçalho:** a Major Mono Display só tem um peso e fica fina em tamanho pequeno. No nome ao lado da logo (canto superior esquerdo) use `font-size: 1.18em`, `letter-spacing: 0.01em`, `-webkit-text-stroke: 0.08em currentColor` e `paint-order: stroke fill`. O usuário pediu duas vezes para engrossar; com 0.045em ainda ficou fino. Na abertura, em tamanho grande, fica sem o traço extra.
- **Abertura animada:** logo no centro → `BC` digitado → vira `bycauãzin` → fecha com `<` e `/>` → legenda `// desenvolvedor & instrutor` (fica ~1 s na tela para dar tempo de ler) → cortina sobe. Código em [../app/components/site-intro.js](../app/components/site-intro.js).

## Levar para outro projeto (ex.: Cacau, o antigo Finance)

1. Escolha as três cores do projeto (contorno, fita, interior) e gere a logo com `make-logo.mjs`, uma versão para cada tema e uma `--quadrado` para a aba.
2. Sem quadrado atrás da logo, também no ícone da aba.
3. Assinatura `<bycauãzin/>` em Major Mono Display, com o mesmo tratamento: "by" na cor de destaque, `<` `/>` a 50%, traço extra no cabeçalho. O produto pode ter o próprio nome ao lado.

**Como ficou no Cacau (2026-11-25, decisões em `finance-app/.agents/DECISIONS.md`):** nome `CACAU` em DM Serif Display ao lado da assinatura `<bycauazin/>`; visual do Finance com o azul-marinho trocado por carvão `#222222`, verde mantido e marrom `#694633` como detalhe; logo com contorno bege, fita marrom e interior verde. No portfólio, o estudo de caso fica em `/projetos/cacau` (o endereço antigo `/projetos/finance-app` redireciona, ver `firebase.json`).
4. Ao trocar um SVG já publicado, mude o `?v=N` no endereço: o Firebase deixa o navegador guardar por 1 hora e a pessoa continua vendo a versão antiga.

## Arquivos

- [logo-template.svg](logo-template.svg): o modelo, com `{{CONTORNO}}`, `{{FITA}}` e `{{INTERIOR}}` no lugar das cores. A fita fica na espessura original (sem engrossar) e o contorno é só traço (`fill="none"`), senão as voltas do meio se juntam.
- [make-logo.mjs](make-logo.mjs): gera o SVG de um projeto. Exemplo:
  `node brand/make-logo.mjs --contorno "#E4F0F6" --fita "#0B2E43" --interior "#FF4F31" --out public/logo-sticker.svg`
  Com `--quadrado`, sai o ícone quadrado para a aba do navegador.

## Imagem de prévia de link (og:image)

[make-og-image.mjs](make-og-image.mjs) gera [../public/og-image.png](../public/og-image.png) (1200×630), a imagem que aparece ao colar o link no WhatsApp, LinkedIn etc. O script renderiza um HTML com os arquivos do portfólio.

- Fundo `#0B2E43` com o circuito do site (mesma grade de 30 px) em `#E4F0F6` a 8%, só do lado direito. Semente fixa: sai sempre igual.
- A [foto de perfil](../public/foto-perfil.jpg) ocupa toda a altura e quase metade da largura. Uma linha laranja marca a divisão com o fundo azul.
- A [logo oficial](../public/logo-sticker.svg) tem 280 px de altura e fica centralizada no painel azul. A assinatura `<bycauãzin/>` em Major Mono Display vem logo abaixo, seguida do cargo “Desenvolvedor full-stack & instrutor” em Geist.
- Uma faixa azul mais clara reúne “Sistemas web · Automação · Dados”.

Rodar: `node brand/make-og-image.mjs` (precisa de internet para baixar as fontes do Google Fonts e do Chrome instalado; outro caminho: `--chrome "..."` ou `CHROME_PATH`). `--html arquivo.html` salva o HTML montado para conferir. Os metadados ficam em [../app/layout.js](../app/layout.js) com URL absoluta `https://bycauazin.com.br/og-image.png`. Ao trocar a imagem, WhatsApp e LinkedIn guardam a antiga por um tempo; no LinkedIn dá para forçar pelo Post Inspector.

## Onde está em uso aqui

[../public/logo-sticker.svg](../public/logo-sticker.svg) (tema escuro), [../public/logo-sticker-light.svg](../public/logo-sticker-light.svg) (tema claro), [../public/logo-favicon.svg](../public/logo-favicon.svg) (aba; segue o tema do sistema). O componente é [../app/components/brand-logo.js](../app/components/brand-logo.js).
