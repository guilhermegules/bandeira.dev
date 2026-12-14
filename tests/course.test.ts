import { describe, expect, it } from 'vitest';
import { courseSchema, isEnglishCourse } from '../src/lib/course';
import { SIDEBAR_CONFIG, extractSidebarSlugs } from '../src/lib/sidebar';

describe('courseSchema and sidebar configuration', () => {
  it('test_should_validate_complete_course_frontmatter_and_apply_defaults', () => {
    const input = {
      track: 'introducao' as const,
      stageOrSemester: 'Etapa 1: Fundamentos',
      stack: ['Lógica', 'Binário'],
      university: 'Harvard / CS50',
      originalTitle: 'CS50x: Introduction to Computer Science',
      language: 'Inglês (com legendas PT-BR)',
      estimatedHours: 20,
    };

    const parsed = courseSchema.parse(input);

    expect(parsed.track).toBe('introducao');
    expect(parsed.prerequisites).toEqual([]);
    expect(parsed.optional).toBe(false);
  });

  it('test_should_reject_invalid_track_empty_stack_and_non_positive_hours', () => {
    const base = {
      track: 'curriculo',
      stageOrSemester: 'Semestre 1',
      stack: ['Python'],
      university: 'MIT',
      originalTitle: '6.0001',
      language: 'Inglês',
      estimatedHours: 40,
    };

    const invalidTrackResult = courseSchema.safeParse({ ...base, track: 'invalido' });
    const emptyStackResult = courseSchema.safeParse({ ...base, stack: [] });
    const zeroHoursResult = courseSchema.safeParse({ ...base, estimatedHours: 0 });

    expect(invalidTrackResult.success).toBe(false);
    expect(emptyStackResult.success).toBe(false);
    expect(zeroHoursResult.success).toBe(false);
  });

  it('test_should_detect_english_courses_and_ignore_portuguese_courses', () => {
    const englishSamples = ['Inglês', 'Inglês (com legendas PT-BR)', 'EN'];
    const portugueseSamples = ['Português', 'Português (PT-BR)'];

    const englishResults = englishSamples.map((language) => isEnglishCourse(language));
    const portugueseResults = portugueseSamples.map((language) => isEnglishCourse(language));

    expect(englishResults).toEqual([true, true, true]);
    expect(portugueseResults).toEqual([false, false]);
  });

  it('test_should_extract_all_47_unique_sidebar_slugs', () => {
    const slugs = extractSidebarSlugs(SIDEBAR_CONFIG);

    expect(slugs).toHaveLength(47);
    expect(slugs).toContain('');
    expect(slugs).toContain('como-estudar');
    expect(slugs).toContain('livros');
    expect(slugs).toContain('introducao/etapa-1/como-computadores-funcionam');
    expect(slugs).toContain('curriculo/semestre-2/c-e-assembly');
    expect(slugs).toContain('curriculo/semestre-3/sistemas-distribuidos');
    expect(slugs).toContain('curriculo/semestre-4/engenharia-ia-e-cloud');
    expect(slugs).toContain('curriculo/opcionais/calculo-1');
    expect(slugs).toContain('universidades');
    expect(slugs).toContain('universidades/univesp');
    expect(slugs).toContain('universidades/mit');
    expect(new Set(slugs).size).toBe(slugs.length);
  });
});
