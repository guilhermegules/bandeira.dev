# Guia de Contribuição do Bandeira

Obrigado pelo interesse em contribuir com o **Bandeira**, um projeto aberto para aumentar a exposição de informações e cursos gratuitos de Computação disponíveis online, com guias de acompanhamento estruturados em Português (Brasil).

## 1. Configuração Local

Pré-requisitos: Node.js 20+ e npm.

```bash
npm install
npm run dev
```

Antes de abrir um Pull Request, execute sempre a verificação completa de testes e build estático:

```bash
npm run test
npm run build
```

- `npm run test`: executa a suíte Vitest (validação de schema, lógica de progresso local e integridade editorial/estrutural de conteúdo).
- `npm run build`: executa `astro check && astro build` para validar tipos TypeScript, coleções de conteúdo e geração estática com Starlight.

## 2. Como Adicionar um Novo Guia de Acompanhamento

1. Copie a estrutura de `.github/TEMPLATE_DISCIPLINA.md`.
2. Crie o arquivo MDX no caminho correspondente à trilha e etapa/semestre:
   - Trilha de Introdução: `src/content/docs/introducao/etapa-<N>/<slug>.mdx`
   - Currículo de Computação: `src/content/docs/curriculo/semestre-<N>/<slug>.mdx`
   - Opcionais: `src/content/docs/curriculo/opcionais/<slug>.mdx`
3. Registre o novo slug na constante `SIDEBAR_CONFIG` em `src/lib/sidebar.ts`.
4. Atualize a página de visão geral (`index.mdx`) da etapa ou semestre correspondente para incluir o link para o novo guia.

## 3. Contrato do Frontmatter (`src/content.config.ts` e `src/lib/course.ts`)

Todo guia de disciplina deve definir um bloco `course:` compatível com `courseSchema` em `src/lib/course.ts`:

```yaml
course:
  track: introducao # ou curriculo
  stageOrSemester: "Etapa 2" # string não vazia
  stack:
    - "Bash"
    - "Linux CLI"
  university: "MIT CSAIL / UNIVESP" # string não vazia
  originalTitle: "Título original do curso" # string não vazia
  language: "Inglês (com legendas PT-BR)" # string não vazia
  estimatedHours: 16 # número positivo (> 0)
  prerequisites:
    - "Pensamento Computacional" # opcional, padrão []
  optional: false # opcional, padrão false
```

- Quando `language` corresponde a inglês (detectado por `isEnglishCourse()`), o componente `CourseMeta.astro` exibe automaticamente o selo `EN`.
- Quando `optional: true`, o guia continua com checklist funcional, mas não altera o denominador obrigatório do painel `GlobalProgress.astro`.
- **Importante:** páginas de visão geral (`index.mdx`) e páginas sob `src/content/docs/universidades/` **não** devem conter o bloco `course:` no frontmatter.

## 4. Estrutura Obrigatória das 5 Seções

Cada Guia de Acompanhamento deve importar e renderizar `<CourseMeta />` e `<StudyChecklist courseId="<slug-exato>" items={[...]} />` (com pelo menos 3 itens) e conter exatamente estes cabeçalhos:

1. `## 1. Por que isso importa na vida real?`
2. `## 2. Fonte Oficial Gratuita`
   - Subseção obrigatória: `### Alternativas Gratuitas em Português (Brasil)`
3. `## 3. Glossário Essencial EN → PT-BR` (tabela Markdown com pelo menos 4 termos)
4. `## 4. Roteiro de Estudo Acompanhado`
5. `## 5. Desafio Prático de Validação`

## 5. Diretrizes Editoriais (Verificadas Automaticamente em CI)

- **Posicionamento neutro:** não utilize superlativos ou promessas exageradas. Descreva o conteúdo com clareza técnica e objetividade.
- **Zero travessão ou meia-risca:** não use os caracteres Unicode `U+2014` nem `U+2013` em arquivos de documentação. Utilize vírgulas, dois-pontos ou parênteses.
- **Links diretos e verificados:** nunca insira URLs de busca no YouTube (páginas de resultados de pesquisa). Use links oficiais de cursos, livros abertos, canais oficiais ou playlists diretas (`youtube.com/playlist?list=...`).
- **Alternativas gratuitas em PT-BR:** todo guia deve oferecer fontes gratuitas diretas em Português (ex.: playlists da UNIVESP, notas do IME-USP, livros abertos da UFMG/UFPR ou canais técnicos abertos).
- **Selo de idioma em todas as fontes da Seção 2:** marque cada item com `<span class="bandeira-lang-tag">EN</span>` ou `<span class="bandeira-lang-tag bandeira-lang-tag--pt">PT-BR</span>`.

## 6. Checklist do Pull Request

- [ ] Frontmatter `course` validado pelo `courseSchema` (ou omitido em páginas de visão geral e universidades).
- [ ] Todas as 5 seções obrigatórias, `<CourseMeta />` e `<StudyChecklist />` com `courseId` idêntico ao slug presentes.
- [ ] Fontes oficiais gratuitas com links diretos e alternativas gratuitas em PT-BR com selos `EN` e `PT-BR`.
- [ ] Nenhum travessão (`U+2014`), meia-risca (`U+2013`), busca do YouTube ou superlativo no conteúdo.
- [ ] Novo slug adicionado em `src/lib/sidebar.ts` e linkado na página `index.mdx` da etapa/semestre.
- [ ] `npm run test` e `npm run build` executados localmente sem erros ou avisos.
