export interface SidebarLinkItem {
  label: string;
  slug: string;
}

export interface SidebarGroupItem {
  label: string;
  collapsed?: boolean;
  items: SidebarItem[];
}

export type SidebarItem = SidebarLinkItem | SidebarGroupItem;

export const SIDEBAR_CONFIG: SidebarGroupItem[] = [
  {
    label: 'Comece Aqui',
    items: [
      { label: 'Visão Geral', slug: '' },
      { label: 'Como Estudar no Bandeira', slug: 'como-estudar' },
      { label: 'Livros Recomendados', slug: 'livros' },
    ],
  },
  {
    label: 'Trilha de Introdução',
    items: [
      {
        label: 'Etapa 1: Fundamentos',
        items: [
          {
            label: 'Como Computadores Funcionam',
            slug: 'introducao/etapa-1/como-computadores-funcionam',
          },
          {
            label: 'Pensamento Computacional',
            slug: 'introducao/etapa-1/pensamento-computacional',
          },
        ],
      },
      {
        label: 'Etapa 2: Ferramentas Essenciais',
        items: [
          { label: 'Visão Geral da Etapa 2', slug: 'introducao/etapa-2' },
          {
            label: 'Terminal Linux e Windows',
            slug: 'introducao/etapa-2/terminal-linux-windows',
          },
          {
            label: 'Editores de Código e Ambiente de Desenvolvimento',
            slug: 'introducao/etapa-2/editores-e-ambiente',
          },
          {
            label: 'Expressões Regulares e Ferramentas de Texto',
            slug: 'introducao/etapa-2/expressoes-regulares-e-texto',
          },
        ],
      },
      {
        label: 'Etapa 3: Base de Programação',
        items: [
          { label: 'Visão Geral da Etapa 3', slug: 'introducao/etapa-3' },
          { label: 'Git e GitHub', slug: 'introducao/etapa-3/git-github' },
          {
            label: 'Programação em C',
            slug: 'introducao/etapa-3/programacao-em-c',
          },
          {
            label: 'Depuração e Testes Automatizados Iniciais',
            slug: 'introducao/etapa-3/depuracao-e-testes',
          },
        ],
      },
      {
        label: 'Etapa 4: Web, Redes e Dados',
        items: [
          { label: 'Visão Geral da Etapa 4', slug: 'introducao/etapa-4' },
          {
            label: 'Fundamentos da Web (HTML, CSS e HTTP)',
            slug: 'introducao/etapa-4/fundamentos-web-html-css-http',
          },
          {
            label: 'Introdução a Redes e APIs',
            slug: 'introducao/etapa-4/introducao-redes-e-apis',
          },
          {
            label: 'Bancos de Dados Relacionais e SQL',
            slug: 'introducao/etapa-4/bancos-de-dados-sql',
          },
        ],
      },
      {
        label: 'Etapa 5: Projeto Integrador',
        items: [
          { label: 'Visão Geral da Etapa 5', slug: 'introducao/etapa-5' },
          {
            label: 'Especificação e Arquitetura do Projeto',
            slug: 'introducao/etapa-5/especificacao-e-arquitetura',
          },
          {
            label: 'Implementação, Testes e Revisão de Código',
            slug: 'introducao/etapa-5/implementacao-testes-e-revisao',
          },
          {
            label: 'Publicação, Documentação e Portfólio Técnico',
            slug: 'introducao/etapa-5/publicacao-documentacao-e-portfolio',
          },
        ],
      },
    ],
  },
  {
    label: 'Currículo de Computação',
    items: [
      {
        label: 'Semestre 1: Fundamentos de CC',
        items: [
          {
            label: 'Introdução à CC com Python',
            slug: 'curriculo/semestre-1/introducao-cc-python',
          },
          {
            label: 'Matemática Discreta',
            slug: 'curriculo/semestre-1/matematica-discreta',
          },
          {
            label: 'Algoritmos e Estruturas de Dados I',
            slug: 'curriculo/semestre-1/algoritmos-1',
          },
        ],
      },
      {
        label: 'Semestre 2: Baixo Nível e Dados',
        items: [
          { label: 'Visão Geral do Semestre 2', slug: 'curriculo/semestre-2' },
          {
            label: 'C e Assembly',
            slug: 'curriculo/semestre-2/c-e-assembly',
          },
          {
            label: 'Arquitetura de Computadores e SO',
            slug: 'curriculo/semestre-2/arquitetura-e-so',
          },
          {
            label: 'Bancos de Dados Internals',
            slug: 'curriculo/semestre-2/bancos-de-dados-internals',
          },
        ],
      },
      {
        label: 'Semestre 3: Sistemas e Concorrência',
        items: [
          { label: 'Visão Geral do Semestre 3', slug: 'curriculo/semestre-3' },
          {
            label: 'Rust e Programação de Sistemas',
            slug: 'curriculo/semestre-3/rust',
          },
          {
            label: 'Redes de Computadores',
            slug: 'curriculo/semestre-3/redes-de-computadores',
          },
          {
            label: 'Programação Concorrente e Sistemas Distribuídos',
            slug: 'curriculo/semestre-3/sistemas-distribuidos',
          },
        ],
      },
      {
        label: 'Semestre 4: Engenharia Moderna',
        items: [
          { label: 'Visão Geral do Semestre 4', slug: 'curriculo/semestre-4' },
          {
            label: 'Arquitetura de Software',
            slug: 'curriculo/semestre-4/arquitetura-de-software',
          },
          {
            label: 'Confiabilidade, Testes e Observabilidade',
            slug: 'curriculo/semestre-4/confiabilidade-testes-observabilidade',
          },
          {
            label: 'Engenharia de Software com IA e Cloud',
            slug: 'curriculo/semestre-4/engenharia-ia-e-cloud',
          },
        ],
      },
      {
        label: 'Opcionais',
        collapsed: true,
        items: [
          { label: 'Cálculo I', slug: 'curriculo/opcionais/calculo-1' },
        ],
      },
    ],
  },
  {
    label: 'Universidades',
    items: [
      { label: 'Visão Geral', slug: 'universidades' },
      {
        label: 'Universidades Brasileiras',
        items: [
          { label: 'UNIVESP', slug: 'universidades/univesp' },
          { label: 'USP (IME)', slug: 'universidades/usp' },
          { label: 'UFRGS (INF)', slug: 'universidades/ufrgs' },
          { label: 'UNICAMP (IC)', slug: 'universidades/unicamp' },
          { label: 'UFMG (DCC)', slug: 'universidades/ufmg' },
          { label: 'UFSCar (DC)', slug: 'universidades/ufscar' },
        ],
      },
      {
        label: 'Universidades Internacionais',
        items: [
          { label: 'MIT', slug: 'universidades/mit' },
          { label: 'Stanford', slug: 'universidades/stanford' },
          { label: 'Harvard', slug: 'universidades/harvard' },
        ],
      },
    ],
  },
];

export function extractSidebarSlugs(items: readonly SidebarItem[]): string[] {
  const slugs: string[] = [];
  for (const item of items) {
    if ('slug' in item) {
      slugs.push(item.slug);
    } else {
      slugs.push(...extractSidebarSlugs(item.items));
    }
  }
  return slugs;
}
