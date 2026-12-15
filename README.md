# Portfólio — Cauã

Desenvolvedor que transforma problemas de negócio em soluções digitais com desenvolvimento web, automação e dados.

[Acessar o portfólio](https://bycauazin.com.br) · [Ver os projetos](https://bycauazin.com.br/projetos/)

> Redesign em andamento na branch `redesign`: veja [REDESIGN-CONTEXTO.md](REDESIGN-CONTEXTO.md) (o que foi pedido, o que fica, o que falta).

## Objetivo

Este site apresenta não apenas as tecnologias que utilizo, mas principalmente como penso e construo soluções.

O portfólio foi organizado para atender três públicos:

- **Clientes:** entendem quais problemas posso ajudar a resolver e como trabalho.
- **Recrutadores:** encontram minhas competências e experiências profissionais.
- **Desenvolvedores:** podem conhecer as decisões técnicas, ferramentas e estrutura dos projetos.

## O que você encontra aqui

O conteúdo está dividido entre dois tipos de entrega:

### Projetos desenvolvidos

Soluções com objetivo e escopo próprios, incluindo aplicações web, automações, integrações e dashboards.

### Soluções em sistemas existentes

Melhorias e funcionalidades desenvolvidas dentro de produtos que já estavam em uso. Essa área mostra minha capacidade de compreender regras de negócio, trabalhar sobre uma base real e entregar soluções sem apresentar cada melhoria como um projeto independente.

Cada projeto possui uma página individual preparada para documentar:

- contexto e problema;
- solução proposta;
- minha participação;
- processo de desenvolvimento;
- resultados e aprendizados;
- links para GitHub e demonstrações;
- imagens, fluxos e trechos de código.

Nos estudos de caso profissionais, a documentação apresenta o problema, a solução, minha contribuição e o resultado. As demonstrações usam dados fictícios e os contextos são descritos de forma genérica.

## Tecnologias

- **Front-end:** React, Next.js e JavaScript.
- **Back-end e dados:** Node.js e PostgreSQL.
- **Automação:** Python e Power Automate.
- **Dados e produtividade:** Power BI, SharePoint e Excel.
- **Publicação:** exportação estática com Next.js e Firebase Hosting.

## Decisões técnicas

O projeto utiliza o App Router do Next.js e uma fonte de dados centralizada para os projetos. A partir dela, a aplicação gera automaticamente a listagem, os filtros por tecnologia e uma página estática para cada documentação.

Essa estrutura facilita a manutenção: um novo projeto pode ser cadastrado sem duplicar páginas ou componentes.

```text
brand/                       # Modelo da logo oficial e gerador de cores (mapa em brand/README.md)
app/
├── components/              # Componentes reutilizáveis (mapa em app/components/README.md)
├── data/projects.js         # Projetos, tecnologias e documentação (inglês em data/projects-en.js)
├── i18n/                    # Idioma PT/EN e troca em círculo (mapa em app/i18n/README.md)
├── projetos/                # Catálogo de projetos (mapa em app/projetos/README.md)
│   └── [slug]/              # Página individual de cada projeto e estudos de caso
├── layout.js                # Estrutura, metadados e tema salvo (claro/escuro)
└── page.js                  # Página inicial
```

O tema claro/escuro e o idioma (português/inglês) valem no site inteiro e ficam guardados no navegador; a troca de tema e de idioma vem num círculo que cresce a partir do botão. `?lang=en` no endereço abre o site em inglês. Nas telas largas, a home, o catálogo e os estudos de caso usam o circuito decorativo à esquerda e uma barra de navegação por seções à direita. Os estudos de caso começam com "O projeto em um minuto" (em poucas palavras + parte técnica) e usam ícones no lugar de números.

A home destaca a experiência com sites e dashboards e como professor nos [cartões de experiência](app/README.md#cartões-de-experiência) e mostra o total de sites e apps no ar. O [topo da home](app/README.md#título-da-home) apresenta os sistemas e as aulas, indica que há projetos mais abaixo e oferece contato pelo WhatsApp no cabeçalho. As [aulas particulares](app/README.md#aulas-particulares) vêm depois dos projetos em destaque. A seção “Mais projetos” reúne um carrossel 3D e o resumo do projeto selecionado. O notebook 3D acompanha a rolagem e voa por trás do conteúdo até Tecnologias e Projetos em destaque no desktop. O conteúdo da home e do catálogo ganha largura em telas grandes, com superfícies em azul-gelo no tema claro.

## Executando localmente

### Requisitos

- Node.js instalado;
- npm para gerenciamento das dependências.

### Instalação

```bash
git clone https://github.com/bycauazin/landing-page.git
cd landing-page
npm install
npm run dev
```

A aplicação estará disponível em [http://localhost:3000](http://localhost:3000).

> Caso o endereço do repositório seja diferente, substitua a URL do comando `git clone`.

## Comandos disponíveis

```bash
npm run dev    # inicia o ambiente de desenvolvimento
npm run lint   # verifica a qualidade do código
npm run build  # gera a versão estática em /out
npm run start  # inicia o servidor de produção do Next.js
```

## Adicionando um projeto

Os projetos ficam em `app/data/projects.js`. Cada item contém as informações exibidas no catálogo e uma estrutura de documentação:

```js
documentation: {
  context: "",
  problem: "",
  solution: "",
  role: "",
  process: "",
  result: "",
  learnings: "",
  githubUrl: "",
  demoUrl: "",
  images: [],
  codeSamples: [],
}
```

Campos opcionais que mudam a página e o cartão:

```js
image: "/project-images/nome.jpg",           // foto da tela (16:10) como capa; sem ela, o cartão mostra os ícones das tecnologias
guide: { plain: ["..."], technical: ["..."] }, // "O projeto em um minuto": em poucas palavras + parte técnica
screens: [{ src, label, icon, caption, phone? }], // galeria de telas (prints com dados fictícios)
features: [{ icon, title, text }],           // recursos curtos, com ícone (nada de 01, 02, 03)
flow: [{ icon, label, note }],               // como as partes se conectam
progress: { done: ["..."], next: ["..."] },   // projetos em desenvolvimento: o que está pronto e o que vem depois
brand: { logo, logoLight?, colors: [{ name, hex }] }, // logo do próprio app (troca com o tema) e paleta, ao lado do título; suba o ?v= ao trocar o SVG
```

Use foto de capa só em projetos que têm tela (app, site, dashboard, janela desktop). Projetos só de código ficam com os ícones.

Para classificar uma entrega, utilize:

```js
portfolioType: "projeto"  // solução com escopo próprio
portfolioType: "solucao" // melhoria em um sistema existente
```

Imagens públicas devem ser armazenadas em [public/](public/README.md). Antes de publicar materiais profissionais, remova dados pessoais, credenciais, URLs internas e informações da empresa.

## Qualidade e publicação

Antes de publicar uma nova versão:

```bash
npm run lint
npm run build
firebase deploy --only hosting
```

O projeto usa exportação estática, URLs com barra final e cabeçalhos de segurança configurados no Firebase Hosting.

## Posicionamento profissional

A descrição atual é abrangente e funciona bem para este portfólio:

> Desenvolvedor que transforma problemas de negócio em soluções digitais com desenvolvimento web, automação e dados.

Outras opções para avaliar no futuro:

- **Mais comercial:** Desenvolvo soluções digitais para simplificar processos, conectar informações e apoiar decisões.
- **Mais técnica:** Desenvolvedor de software com atuação em aplicações web, APIs, automações e análise de dados.
- **Mais orientada a produto:** Transformo necessidades de negócio em produtos e melhorias digitais simples, úteis e sustentáveis.
- **Mais pessoal:** Gosto de entender problemas, organizar a complexidade e construir tecnologia que funciona no dia a dia.

## Contato

Se você tem um projeto, uma oportunidade ou quer conversar sobre tecnologia:

- [Portfólio](https://bycauazin.com.br)
- [GitHub](https://github.com/bycauazin)
- [LinkedIn](https://www.linkedin.com/in/caua-costa-santana/)
- [WhatsApp](https://wa.me/5521988120757)
- **E-mail:** adicionar endereço profissional

---

Desenvolvido por **Cauã** com Next.js e Firebase.
