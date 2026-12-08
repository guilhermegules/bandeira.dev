# Bandeira

**Bandeira** é um projeto aberto para aumentar a exposição de informações e cursos gratuitos de Computação disponíveis online, oferecendo **Guias de Acompanhamento** estruturados em Português (Brasil).

Todo o progresso de estudo é salvo localmente no navegador (`localStorage`), com suporte a exportação e importação em JSON (esquema v1), sem necessidade de cadastro, backend ou banco de dados remoto.

## Por que Tamanduá-Bandeira?

O projeto leva o nome e a identidade visual do **tamanduá-bandeira** (*Myrmecophaga tridactyla*), espécie nativa do Brasil conhecida pela paciência, foco e constância. Assim como o aprendizado consistente em Ciência da Computação, o objetivo aqui não é correr atrás de atalhos, mas avançar passo a passo com profundidade técnica e acesso livre ao conhecimento.

## Estrutura do Conteúdo

- **Comece Aqui:** página inicial com painel de progresso global (`GlobalProgress`) e o guia [Como Estudar no Bandeira](src/content/docs/como-estudar.mdx).
- **Trilha de Introdução (Etapas 1 a 5):** porta de entrada para quem está começando do zero, cobrindo como computadores funcionam, pensamento computacional, terminal Linux/Windows, Git/GitHub, programação em C e mapas das etapas seguintes.
- **Currículo de Computação (Semestres 1 a 4 + Opcionais):**
  - **Semestre 1 (Fundamentos de CC):** Introdução à CC com Python, Matemática Discreta e Algoritmos e Estruturas de Dados I.
  - **Semestre 2 (Baixo Nível e Dados):** [Visão Geral](src/content/docs/curriculo/semestre-2/index.mdx), C e Assembly, Arquitetura de Computadores e SO, e Bancos de Dados Internals.
  - **Semestre 3 (Sistemas e Concorrência):** [Visão Geral](src/content/docs/curriculo/semestre-3/index.mdx), Rust e Programação de Sistemas, Redes de Computadores, e Programação Concorrente e Sistemas Distribuídos.
  - **Semestre 4 (Engenharia Moderna):** [Visão Geral](src/content/docs/curriculo/semestre-4/index.mdx), Arquitetura de Software, Confiabilidade, Testes e Observabilidade, e Engenharia de Software com IA e Cloud.
  - **Opcionais:** Cálculo I.
- **Universidades:** seção dedicada com grades curriculares públicas, canais oficiais no YouTube e mapeamento para as trilhas do Bandeira de 6 universidades públicas brasileiras (**UNIVESP**, **USP/IME**, **UFRGS/INF**, **UNICAMP/IC**, **UFMG/DCC**, **UFSCar/DC**) e 3 universidades internacionais (**MIT**, **Stanford**, **Harvard**).

## Stack Técnica

- **Astro 5** + **Starlight** (`@astrojs/starlight`) para geração estática, busca local com Pagefind e interface dark-first em `pt-BR`.
- **TypeScript** em modo estrito e **Zod** (`astro/zod`) para validação de frontmatter em tempo de build e em testes unitários.
- **Vitest** para testes unitários e de integridade de conteúdo.
- **Persistência 100% no cliente** via `localStorage` (`progress:<courseId>`) com backup portátil em JSON v1.

## Comandos Locais

```bash
npm install       # instala as dependências
npm run dev       # inicia o servidor de desenvolvimento local
npm run test      # executa a suíte de testes Vitest
npm run build     # executa astro check && astro build
npm run preview   # pré-visualiza o build estático gerado
```

## Estrutura do Projeto

```text
.
├── .github/
│   └── TEMPLATE_DISCIPLINA.md   # Modelo oficial de Guia de Acompanhamento
├── public/
│   ├── favicon.jpeg
│   └── logo.svg
├── src/
│   ├── assets/bandeira.jpeg
│   ├── components/              # CourseMeta, StudyChecklist, GlobalProgress
│   ├── content/docs/            # Guias MDX, visões gerais e seção Universidades
│   ├── lib/                     # course.ts, progress.ts, sidebar.ts
│   ├── styles/custom.css        # Tema Tamanduá-Bandeira (dark-first e light)
│   └── content.config.ts
├── tests/                       # Testes unitários e de integridade de conteúdo
├── astro.config.mjs
├── CONTRIBUTING.md
└── README.md
```

## Como Contribuir

Contribuições da comunidade são muito bem-vindas, seja para criar novos guias nas etapas em planejamento, atualizar links oficiais ou adicionar playlists gratuitas em Português.

Leia o guia completo em [CONTRIBUTING.md](CONTRIBUTING.md) e utilize o modelo oficial em [.github/TEMPLATE_DISCIPLINA.md](.github/TEMPLATE_DISCIPLINA.md).
