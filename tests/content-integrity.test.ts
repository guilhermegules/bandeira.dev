import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { parse as parseYaml } from 'yaml';
import { courseSchema } from '../src/lib/course';
import { SIDEBAR_CONFIG, extractSidebarSlugs } from '../src/lib/sidebar';

const REPO_ROOT = process.cwd();
const DOCS_ROOT = path.resolve(REPO_ROOT, 'src/content/docs');

const REFERENCE_GUIDE_SLUGS = [
  'introducao/etapa-1/como-computadores-funcionam',
  'introducao/etapa-1/pensamento-computacional',
  'introducao/etapa-2/terminal-linux-windows',
  'introducao/etapa-2/editores-e-ambiente',
  'introducao/etapa-2/expressoes-regulares-e-texto',
  'introducao/etapa-3/git-github',
  'introducao/etapa-3/programacao-em-c',
  'introducao/etapa-3/depuracao-e-testes',
  'introducao/etapa-4/fundamentos-web-html-css-http',
  'introducao/etapa-4/introducao-redes-e-apis',
  'introducao/etapa-4/bancos-de-dados-sql',
  'introducao/etapa-5/especificacao-e-arquitetura',
  'introducao/etapa-5/implementacao-testes-e-revisao',
  'introducao/etapa-5/publicacao-documentacao-e-portfolio',
  'curriculo/semestre-1/introducao-cc-python',
  'curriculo/semestre-1/matematica-discreta',
  'curriculo/semestre-1/algoritmos-1',
  'curriculo/semestre-2/c-e-assembly',
  'curriculo/semestre-2/arquitetura-e-so',
  'curriculo/semestre-2/bancos-de-dados-internals',
  'curriculo/semestre-3/rust',
  'curriculo/semestre-3/redes-de-computadores',
  'curriculo/semestre-3/sistemas-distribuidos',
  'curriculo/semestre-4/arquitetura-de-software',
  'curriculo/semestre-4/confiabilidade-testes-observabilidade',
  'curriculo/semestre-4/engenharia-ia-e-cloud',
] as const;

const OPTIONAL_GUIDE_SLUGS = ['curriculo/opcionais/calculo-1'] as const;

const REQUIRED_GUIDE_HEADINGS = [
  '## 1. Por que isso importa na vida real?',
  '## 2. Fonte Oficial Gratuita',
  '### Alternativas Gratuitas em Português (Brasil)',
  '## 3. Glossário Essencial EN → PT-BR',
  '## 4. Roteiro de Estudo Acompanhado',
  '## 5. Desafio Prático de Validação',
] as const;

const BRAZILIAN_UNIVERSITIES = [
  'univesp',
  'usp',
  'ufrgs',
  'unicamp',
  'ufmg',
  'ufscar',
] as const;

const INTERNATIONAL_UNIVERSITIES = ['mit', 'stanford', 'harvard'] as const;

const OPEN_SOURCE_DOC_PATHS = [
  'README.md',
  'CONTRIBUTING.md',
  '.github/TEMPLATE_DISCIPLINA.md',
] as const;

const REQUIRED_REPO_FILES = [
  '.github/TEMPLATE_DISCIPLINA.md',
  'CONTRIBUTING.md',
  'README.md',
  'public/logo.svg',
  'public/favicon.jpeg',
  'src/assets/bandeira.jpeg',
] as const;

function collectMdxFiles(dir: string): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectMdxFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith('.mdx')) {
      files.push(fullPath);
    }
  }

  return files;
}

function toPosixRelative(root: string, filePath: string): string {
  return path.relative(root, filePath).split(path.sep).join('/');
}

function resolveSlugToFile(slug: string): string | null {
  const candidates =
    slug === ''
      ? [path.join(DOCS_ROOT, 'index.mdx')]
      : [
          path.join(DOCS_ROOT, `${slug}.mdx`),
          path.join(DOCS_ROOT, slug, 'index.mdx'),
        ];

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }

  return null;
}

function extractFrontmatter(content: string): Record<string, unknown> {
  const match = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) {
    return {};
  }
  const parsed: unknown = parseYaml(match[1]);
  if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
    return parsed as Record<string, unknown>;
  }
  return {};
}

describe('content integrity integration suite', () => {
  it('test_should_resolve_every_sidebar_slug_to_an_existing_doc_file', () => {
    const slugs = extractSidebarSlugs(SIDEBAR_CONFIG);

    const missingSlugs = slugs.filter((slug) => resolveSlugToFile(slug) === null);

    expect(slugs).toHaveLength(47);
    expect(new Set(slugs).size).toBe(47);
    expect(missingSlugs).toEqual([]);
  });

  it('test_should_validate_all_course_frontmatter_blocks_against_courseSchema', () => {
    const mdxFiles = collectMdxFiles(DOCS_ROOT);
    const invalidCourses: string[] = [];
    const forbiddenCourseFiles: string[] = [];
    const mandatoryIntroducao: string[] = [];
    const mandatoryCurriculo: string[] = [];
    const optionalCurriculo: string[] = [];

    for (const filePath of mdxFiles) {
      const relativePath = toPosixRelative(DOCS_ROOT, filePath);
      const content = fs.readFileSync(filePath, 'utf-8');
      const frontmatter = extractFrontmatter(content);

      if (!('course' in frontmatter) || frontmatter.course === undefined) {
        continue;
      }

      if (
        relativePath.startsWith('universidades/') ||
        path.posix.basename(relativePath) === 'index.mdx'
      ) {
        forbiddenCourseFiles.push(relativePath);
      }

      const result = courseSchema.safeParse(frontmatter.course);
      if (!result.success) {
        invalidCourses.push(`${relativePath}: ${result.error.message}`);
        continue;
      }

      if (result.data.track === 'introducao' && !result.data.optional) {
        mandatoryIntroducao.push(relativePath);
      } else if (result.data.track === 'curriculo' && !result.data.optional) {
        mandatoryCurriculo.push(relativePath);
      } else if (result.data.track === 'curriculo' && result.data.optional) {
        optionalCurriculo.push(relativePath);
      }
    }

    expect(invalidCourses).toEqual([]);
    expect(forbiddenCourseFiles).toEqual([]);
    expect(mandatoryIntroducao).toHaveLength(14);
    expect(mandatoryCurriculo).toHaveLength(12);
    expect(optionalCurriculo).toEqual(['curriculo/opcionais/calculo-1.mdx']);
  });

  it('test_should_enforce_zero_em_dashes_en_dashes_youtube_searches_and_superlatives', () => {
    const mdxFiles = collectMdxFiles(DOCS_ROOT);
    const docFiles = OPEN_SOURCE_DOC_PATHS.map((relativePath) =>
      path.resolve(REPO_ROOT, relativePath),
    );
    const filesToScan = [...mdxFiles, ...docFiles];
    const violations: string[] = [];

    for (const filePath of filesToScan) {
      const relativePath = toPosixRelative(REPO_ROOT, filePath);
      const content = fs.readFileSync(filePath, 'utf-8');

      if (/[\u2013\u2014]/.test(content)) {
        violations.push(`${relativePath}: contains em-dash or en-dash`);
      }
      if (/youtube\.com\/results|\/search\?query=/i.test(content)) {
        violations.push(`${relativePath}: contains YouTube search URL`);
      }
      if (/melhores cursos( do mundo)?/i.test(content)) {
        violations.push(`${relativePath}: contains banned superlative`);
      }
    }

    expect(violations).toEqual([]);
  });

  it('test_should_verify_all_17_reference_guides_and_optional_guide_have_required_sections_and_components', () => {
    const allGuideSlugs = [...REFERENCE_GUIDE_SLUGS, ...OPTIONAL_GUIDE_SLUGS];
    const violations: string[] = [];

    for (const slug of allGuideSlugs) {
      const filePath = path.join(DOCS_ROOT, `${slug}.mdx`);
      const content = fs.readFileSync(filePath, 'utf-8');

      for (const heading of REQUIRED_GUIDE_HEADINGS) {
        if (!content.includes(heading)) {
          violations.push(`${slug}: missing heading "${heading}"`);
        }
      }

      if (!content.includes('<CourseMeta')) {
        violations.push(`${slug}: missing <CourseMeta`);
      }
      if (!content.includes('<StudyChecklist')) {
        violations.push(`${slug}: missing <StudyChecklist`);
      }
      if (!content.includes(`courseId="${slug}"`)) {
        violations.push(`${slug}: missing courseId="${slug}"`);
      }
      if (!content.includes('class="bandeira-lang-tag"')) {
        violations.push(`${slug}: missing EN language tag`);
      }
      if (!content.includes('bandeira-lang-tag--pt')) {
        violations.push(`${slug}: missing PT-BR language tag`);
      }
    }

    expect(allGuideSlugs).toHaveLength(27);
    expect(violations).toEqual([]);
  });

  it('test_should_verify_all_9_university_pages_have_language_tags_and_official_links', () => {
    const violations: string[] = [];

    for (const slug of BRAZILIAN_UNIVERSITIES) {
      const filePath = path.join(DOCS_ROOT, 'universidades', `${slug}.mdx`);
      const content = fs.readFileSync(filePath, 'utf-8');

      if (!content.includes('bandeira-lang-tag--pt')) {
        violations.push(`universidades/${slug}.mdx: missing PT-BR language tag`);
      }
      if (!content.includes('youtube.com/')) {
        violations.push(`universidades/${slug}.mdx: missing direct youtube.com/ link`);
      }
    }

    for (const slug of INTERNATIONAL_UNIVERSITIES) {
      const filePath = path.join(DOCS_ROOT, 'universidades', `${slug}.mdx`);
      const content = fs.readFileSync(filePath, 'utf-8');

      if (!content.includes('class="bandeira-lang-tag"')) {
        violations.push(`universidades/${slug}.mdx: missing EN language tag`);
      }
      if (!content.includes('youtube.com/')) {
        violations.push(`universidades/${slug}.mdx: missing direct youtube.com/ link`);
      }
    }

    expect(violations).toEqual([]);
  });

  it('test_should_verify_open_source_docs_and_assets_exist', () => {
    const missingFiles = REQUIRED_REPO_FILES.filter(
      (relativePath) => !fs.existsSync(path.resolve(REPO_ROOT, relativePath)),
    );

    expect(missingFiles).toEqual([]);
  });
});
