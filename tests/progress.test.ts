import { describe, expect, it } from 'vitest';
import {
  PROGRESS_KEY_PREFIX,
  applyImportedProgress,
  buildProgressKey,
  calculateCoursePercentage,
  parseProgressImport,
  readAllProgress,
  readCourseProgress,
  serializeProgressExport,
  summarizeTrackProgress,
  writeCourseProgress,
  type CourseCatalogEntry,
  type StoredCourseProgress,
} from '../src/lib/progress';

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.get(key) ?? null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, value);
    },
  };
}

describe('progress persistence and summarization', () => {
  it('test_should_calculate_clamped_course_percentage_for_boundaries', () => {
    const inputs: Array<[number, number]> = [
      [0, 0],
      [-1, 4],
      [2, 4],
      [10, 4],
    ];

    const percentages = inputs.map(([checked, total]) =>
      calculateCoursePercentage(checked, total),
    );

    expect(percentages).toEqual([0, 0, 50, 100]);
  });

  it('test_should_write_deduplicated_progress_and_read_it_back', () => {
    const storage = createMemoryStorage();
    const courseId = 'introducao/etapa-1/como-computadores-funcionam';
    const timestamp = new Date('2026-01-15T12:00:00.000Z');

    const written = writeCourseProgress(storage, courseId, ['a', 'a', 'b'], 4, timestamp);
    const loaded = readCourseProgress(storage, courseId);

    expect(buildProgressKey(courseId)).toBe(`${PROGRESS_KEY_PREFIX}${courseId}`);
    expect(storage.getItem(`${PROGRESS_KEY_PREFIX}${courseId}`)).not.toBeNull();
    expect(written).toEqual({
      checked: ['a', 'b'],
      total: 4,
      updatedAt: '2026-01-15T12:00:00.000Z',
    });
    expect(loaded).toEqual(written);
  });

  it('test_should_return_null_when_stored_json_is_corrupted_or_malformed', () => {
    const storage = createMemoryStorage();
    storage.setItem(buildProgressKey('corrupted'), '{invalid-json');
    storage.setItem(
      buildProgressKey('missing-total'),
      JSON.stringify({ checked: ['a'], updatedAt: '2026-01-15T12:00:00.000Z' }),
    );

    const corruptedResult = readCourseProgress(storage, 'corrupted');
    const malformedResult = readCourseProgress(storage, 'missing-total');

    expect(corruptedResult).toBeNull();
    expect(malformedResult).toBeNull();
  });

  it('test_should_read_all_valid_progress_keys_and_ignore_unrelated_keys', () => {
    const storage = createMemoryStorage();
    const validEntry: StoredCourseProgress = {
      checked: ['item-1'],
      total: 3,
      updatedAt: '2026-01-15T12:00:00.000Z',
    };
    storage.setItem('theme', 'dark');
    storage.setItem(PROGRESS_KEY_PREFIX, JSON.stringify(validEntry));
    storage.setItem(`${PROGRESS_KEY_PREFIX}bad`, '{not-json');
    storage.setItem(`${PROGRESS_KEY_PREFIX}c1`, JSON.stringify(validEntry));

    const allProgress = readAllProgress(storage);

    expect(allProgress).toEqual({ c1: validEntry });
  });

  it('test_should_summarize_track_progress_excluding_optional_courses', () => {
    const catalog: CourseCatalogEntry[] = [
      {
        courseId: 'curriculo/semestre-1/introducao-cc-python',
        title: 'Introdução à CC com Python',
        track: 'curriculo',
        stageOrSemester: 'Semestre 1',
        optional: false,
      },
      {
        courseId: 'curriculo/semestre-1/matematica-discreta',
        title: 'Matemática Discreta',
        track: 'curriculo',
        stageOrSemester: 'Semestre 1',
        optional: false,
      },
      {
        courseId: 'curriculo/opcionais/calculo-1',
        title: 'Cálculo I',
        track: 'curriculo',
        stageOrSemester: 'Opcionais',
        optional: true,
      },
      {
        courseId: 'introducao/etapa-1/como-computadores-funcionam',
        title: 'Como Computadores Funcionam',
        track: 'introducao',
        stageOrSemester: 'Etapa 1',
        optional: false,
      },
    ];
    const progressByCourse: Record<string, StoredCourseProgress> = {
      'curriculo/semestre-1/introducao-cc-python': {
        checked: ['1', '2', '3', '4'],
        total: 4,
        updatedAt: '2026-01-15T12:00:00.000Z',
      },
      'curriculo/semestre-1/matematica-discreta': {
        checked: ['1', '2'],
        total: 4,
        updatedAt: '2026-01-15T12:00:00.000Z',
      },
      'curriculo/opcionais/calculo-1': {
        checked: ['1', '2'],
        total: 2,
        updatedAt: '2026-01-15T12:00:00.000Z',
      },
    };

    const summary = summarizeTrackProgress(catalog, progressByCourse, 'curriculo');

    expect(summary).toEqual({
      track: 'curriculo',
      totalCourses: 2,
      startedCourses: 2,
      completedCourses: 1,
      percentage: 75,
    });
  });

  it('test_should_roundtrip_export_and_import_v1_progress_payload', () => {
    const original: Record<string, StoredCourseProgress> = {
      'introducao/etapa-1/como-computadores-funcionam': {
        checked: ['a', 'b'],
        total: 4,
        updatedAt: '2026-01-15T12:00:00.000Z',
      },
      'curriculo/semestre-1/algoritmos-1': {
        checked: ['x'],
        total: 5,
        updatedAt: '2026-01-16T09:30:00.000Z',
      },
    };
    const exportTime = new Date('2026-01-17T10:00:00.000Z');
    const freshStorage = createMemoryStorage();

    const serialized = serializeProgressExport(original, exportTime);
    const parsed = parseProgressImport(serialized);
    const appliedCount = applyImportedProgress(freshStorage, parsed);
    const restored = readAllProgress(freshStorage);

    expect(parsed.schemaVersion).toBe(1);
    expect(parsed.exportedAt).toBe('2026-01-17T10:00:00.000Z');
    expect(appliedCount).toBe(2);
    expect(restored).toEqual(original);
  });

  it('test_should_reject_invalid_import_payloads_with_explicit_portuguese_errors', () => {
    const invalidJson = '{broken';
    const nullRoot = 'null';
    const unsupportedVersion = JSON.stringify({
      schemaVersion: 2,
      exportedAt: '2026-01-17T10:00:00.000Z',
      courses: {},
    });
    const invalidCoursesArray = JSON.stringify({
      schemaVersion: 1,
      exportedAt: '2026-01-17T10:00:00.000Z',
      courses: [],
    });
    const negativeTotalCourse = JSON.stringify({
      schemaVersion: 1,
      exportedAt: '2026-01-17T10:00:00.000Z',
      courses: {
        'curriculo/semestre-1/algoritmos-1': {
          checked: ['a'],
          total: -1,
          updatedAt: '2026-01-17T10:00:00.000Z',
        },
      },
    });

    expect(() => parseProgressImport(invalidJson)).toThrow(
      'Arquivo JSON inválido. Verifique a sintaxe antes de importar.',
    );
    expect(() => parseProgressImport(nullRoot)).toThrow(
      'Formato de progresso inválido: objeto raiz esperado.',
    );
    expect(() => parseProgressImport(unsupportedVersion)).toThrow(
      'Versão de esquema não suportada. Esperado schemaVersion: 1.',
    );
    expect(() => parseProgressImport(invalidCoursesArray)).toThrow(
      'Campo "courses" ausente ou inválido no arquivo importado.',
    );
    expect(() => parseProgressImport(negativeTotalCourse)).toThrow(
      'Entrada de progresso inválida para o curso "curriculo/semestre-1/algoritmos-1".',
    );
  });
});
