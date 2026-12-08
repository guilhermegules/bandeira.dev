# Template Oficial de Guia de Acompanhamento

Copie o bloco MDX abaixo ao criar uma nova disciplina em `src/content/docs/<trilha>/<etapa-ou-semestre>/<slug>.mdx` e registre o slug correspondente em `src/lib/sidebar.ts`.

## Referência do Schema Zod (`src/lib/course.ts` e `src/content.config.ts`)

| Campo em `course` | Tipo Zod | Obrigatório | Observação |
| --- | --- | --- | --- |
| `track` | `'introducao' \| 'curriculo'` | Sim | Define em qual trilha o guia entra no `GlobalProgress` |
| `stageOrSemester` | `string` (min 1) | Sim | Ex.: `Etapa 2`, `Semestre 3`, `Opcional` |
| `stack` | `string[]` (min 1 item) | Sim | Tecnologias, conceitos ou ferramentas principais |
| `university` | `string` (min 1) | Sim | Instituições ou projetos das fontes oficiais |
| `originalTitle` | `string` (min 1) | Sim | Título do curso ou livro de referência |
| `language` | `string` (min 1) | Sim | Se contiver `Inglês` ou `EN`, o selo `EN` aparece no `CourseMeta` |
| `estimatedHours` | `number` (`> 0`) | Sim | Carga horária estimada em horas |
| `prerequisites` | `string[]` | Não (padrão `[]`) | Lista de disciplinas recomendadas antes deste guia |
| `optional` | `boolean` | Não (padrão `false`) | Quando `true`, não entra no denominador do progresso obrigatório |

> **Atenção:** Páginas de visão geral (`index.mdx`) e páginas de `src/content/docs/universidades/` **não** devem incluir o bloco `course:` no frontmatter.

## Regras Editoriais Obrigatórias

- Use posicionamento neutro (evite superlativos).
- Não utilize travessão (`U+2014`) nem meia-risca (`U+2013`). Prefira vírgulas, dois-pontos ou parênteses.
- Utilize apenas links diretos verificados (proibido usar URLs de busca do YouTube).
- Inclua sempre alternativas gratuitas em Português (playlists diretas de universidades públicas ou canais técnicos abertos).
- Marque cada fonte da Seção 2 com `<span class="bandeira-lang-tag">EN</span>` ou `<span class="bandeira-lang-tag bandeira-lang-tag--pt">PT-BR</span>`.
- Defina `courseId` no `<StudyChecklist />` exatamente igual ao slug da página (ex.: `"curriculo/semestre-2/arquitetura-e-so"`), com pelo menos 3 itens.

## Modelo MDX para Copiar

````mdx
---
title: "Nome da Disciplina"
description: "Resumo objetivo do que o estudante aprende nesta disciplina e qual problema prático ela resolve."
course:
  track: curriculo
  stageOrSemester: "Semestre 2"
  stack:
    - "Conceito ou Tecnologia 1"
    - "Conceito ou Tecnologia 2"
    - "Ferramenta 3"
  university: "Instituição Principal / UNIVESP"
  originalTitle: "Título Original do Curso ou Livro Aberto"
  language: "Inglês (com legendas PT-BR)"
  estimatedHours: 45
  prerequisites:
    - "Disciplina Pré-requisito"
  optional: false
---

import CourseMeta from '../../../../components/CourseMeta.astro';
import StudyChecklist from '../../../../components/StudyChecklist.astro';

<CourseMeta />

## 1. Por que isso importa na vida real?

Explique em dois ou três parágrafos claros qual problema de engenharia real esta disciplina resolve no dia a dia de desenvolvimento, infraestrutura ou pesquisa. Evite jargões vazios e conecte a teoria com exemplos concretos.

## 2. Fonte Oficial Gratuita

- <span class="bandeira-lang-tag">EN</span> [Nome do Curso ou Livro Oficial](https://ocw.mit.edu/): descrição curta do que acompanhar nesta fonte principal.
- <span class="bandeira-lang-tag">EN</span> [Documentação ou Material Complementar Oficial](https://cs50.harvard.edu/x/): descrição curta dos laboratórios, exercícios ou notas de aula.

### Alternativas Gratuitas em Português (Brasil)

- <span class="bandeira-lang-tag bandeira-lang-tag--pt">PT-BR</span> [UNIVESP: Nome da Playlist Direta](https://www.youtube.com/playlist?list=PLxI8Can9yAHdG-xUDj6i-HGB7IAsAU-t1): descrição curta do conteúdo abordado na playlist direta da universidade.
- <span class="bandeira-lang-tag bandeira-lang-tag--pt">PT-BR</span> [Material Aberto em Português (USP/UFMG/UFPR)](https://www.ime.usp.br/~pf/algoritmos/): descrição curta das notas de aula, livro gratuito ou exercícios em Português.

## 3. Glossário Essencial EN → PT-BR

| Termo em Inglês | Equivalente em Português | Significado Prático |
| --- | --- | --- |
| Term 1 | Termo 1 | Explicação objetiva em uma frase |
| Term 2 | Termo 2 | Explicação objetiva em uma frase |
| Term 3 | Termo 3 | Explicação objetiva em uma frase |
| Term 4 | Termo 4 | Explicação objetiva em uma frase |

## 4. Roteiro de Estudo Acompanhado

<StudyChecklist
  courseId="curriculo/semestre-2/slug-da-disciplina"
  items={[
    {
      id: "modulo-1",
      label: "Módulo 1: Fundamentos e primeiros exemplos práticos",
      note: "Aulas 1 a 3 e leitura dos capítulos introdutórios"
    },
    {
      id: "modulo-2",
      label: "Módulo 2: Estruturas centrais e análise de compromissos",
      note: "Aulas 4 a 7 com resolução da lista de exercícios"
    },
    {
      id: "modulo-3",
      label: "Módulo 3: Laboratório aplicado e depuração",
      note: "Implementação guiada e testes de borda"
    },
    {
      id: "modulo-4",
      label: "Módulo 4: Consolidação e revisão ativa",
      note: "Resumo próprio e execução do desafio prático"
    }
  ]}
/>

## 5. Desafio Prático de Validação

Descreva um projeto pequeno, verificável e autônomo que comprove o domínio dos conceitos estudados:

1. **Escopo mínimo:** especifique exatamente o que precisa ser construído.
2. **Critérios de verificação:** liste comportamentos ou testes que o estudante deve executar para validar a solução.
3. **Extensão opcional:** sugira um aprofundamento extra para quem quiser ir além.
````
