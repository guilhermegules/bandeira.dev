import type { CourseTrack } from './course';

export type { CourseTrack };

export interface CourseCatalogEntry {
  courseId: string;
  title: string;
  track: CourseTrack;
  stageOrSemester: string;
  optional: boolean;
}

export interface StoredCourseProgress {
  checked: string[];
  total: number;
  updatedAt: string;
}

export interface ProgressExportPayload {
  schemaVersion: 1;
  exportedAt: string;
  courses: Record<string, StoredCourseProgress>;
}

export interface TrackProgressSummary {
  track: CourseTrack;
  totalCourses: number;
  startedCourses: number;
  completedCourses: number;
  percentage: number;
}

export const PROGRESS_KEY_PREFIX = 'progress:';

export function buildProgressKey(courseId: string): string {
  return `${PROGRESS_KEY_PREFIX}${courseId}`;
}

export function isValidStoredProgress(value: unknown): value is StoredCourseProgress {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }

  const candidate = value as Record<string, unknown>;
  if (!Array.isArray(candidate.checked)) {
    return false;
  }
  if (!candidate.checked.every((item) => typeof item === 'string')) {
    return false;
  }
  if (typeof candidate.total !== 'number' || !Number.isInteger(candidate.total) || candidate.total < 0) {
    return false;
  }
  if (typeof candidate.updatedAt !== 'string' || candidate.updatedAt.length === 0) {
    return false;
  }

  return true;
}

export function calculateCoursePercentage(checkedCount: number, total: number): number {
  if (total <= 0 || checkedCount <= 0) {
    return 0;
  }
  return Math.min(100, Math.round((checkedCount / total) * 100));
}

export function readCourseProgress(
  storage: Pick<Storage, 'getItem'>,
  courseId: string,
): StoredCourseProgress | null {
  const raw = storage.getItem(buildProgressKey(courseId));
  if (raw === null) {
    return null;
  }

  try {
    const parsed: unknown = JSON.parse(raw);
    return isValidStoredProgress(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

export function writeCourseProgress(
  storage: Pick<Storage, 'setItem'>,
  courseId: string,
  checked: string[],
  total: number,
  now: Date = new Date(),
): StoredCourseProgress {
  const entry: StoredCourseProgress = {
    checked: Array.from(new Set(checked)),
    total: Math.max(0, Math.trunc(total)),
    updatedAt: now.toISOString(),
  };
  storage.setItem(buildProgressKey(courseId), JSON.stringify(entry));
  return entry;
}

export function readAllProgress(
  storage: Pick<Storage, 'length' | 'key' | 'getItem'>,
): Record<string, StoredCourseProgress> {
  const result: Record<string, StoredCourseProgress> = {};

  for (let index = 0; index < storage.length; index += 1) {
    const key = storage.key(index);
    if (!key || !key.startsWith(PROGRESS_KEY_PREFIX)) {
      continue;
    }

    const courseId = key.slice(PROGRESS_KEY_PREFIX.length);
    if (courseId.length === 0) {
      continue;
    }

    const entry = readCourseProgress(storage, courseId);
    if (entry !== null) {
      result[courseId] = entry;
    }
  }

  return result;
}

export function summarizeTrackProgress(
  catalog: CourseCatalogEntry[],
  progressByCourse: Record<string, StoredCourseProgress>,
  track: CourseTrack,
): TrackProgressSummary {
  const mandatoryCourses = catalog.filter((entry) => entry.track === track && !entry.optional);
  const totalCourses = mandatoryCourses.length;

  if (totalCourses === 0) {
    return {
      track,
      totalCourses: 0,
      startedCourses: 0,
      completedCourses: 0,
      percentage: 0,
    };
  }

  let startedCourses = 0;
  let completedCourses = 0;
  let percentageSum = 0;

  for (const course of mandatoryCourses) {
    const progress = progressByCourse[course.courseId];
    if (!progress) {
      continue;
    }

    const coursePercentage = calculateCoursePercentage(progress.checked.length, progress.total);
    if (progress.checked.length > 0) {
      startedCourses += 1;
    }
    if (coursePercentage >= 100) {
      completedCourses += 1;
    }
    percentageSum += coursePercentage;
  }

  return {
    track,
    totalCourses,
    startedCourses,
    completedCourses,
    percentage: Math.round(percentageSum / totalCourses),
  };
}

export function serializeProgressExport(
  progressByCourse: Record<string, StoredCourseProgress>,
  now: Date = new Date(),
): string {
  const payload: ProgressExportPayload = {
    schemaVersion: 1,
    exportedAt: now.toISOString(),
    courses: progressByCourse,
  };
  return JSON.stringify(payload, null, 2);
}

export function parseProgressImport(rawJson: string): ProgressExportPayload {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    throw new Error('Arquivo JSON inválido. Verifique a sintaxe antes de importar.');
  }

  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    throw new Error('Formato de progresso inválido: objeto raiz esperado.');
  }

  const record = parsed as Record<string, unknown>;
  if (record.schemaVersion !== 1) {
    throw new Error('Versão de esquema não suportada. Esperado schemaVersion: 1.');
  }

  if (
    typeof record.courses !== 'object' ||
    record.courses === null ||
    Array.isArray(record.courses)
  ) {
    throw new Error('Campo "courses" ausente ou inválido no arquivo importado.');
  }

  const validatedCourses: Record<string, StoredCourseProgress> = {};
  for (const [courseId, entry] of Object.entries(record.courses as Record<string, unknown>)) {
    if (courseId.trim().length === 0 || !isValidStoredProgress(entry)) {
      throw new Error(`Entrada de progresso inválida para o curso "${courseId}".`);
    }
    validatedCourses[courseId] = {
      checked: Array.from(new Set(entry.checked)),
      total: entry.total,
      updatedAt: entry.updatedAt,
    };
  }

  const exportedAt =
    typeof record.exportedAt === 'string' && record.exportedAt.length > 0
      ? record.exportedAt
      : new Date().toISOString();

  return {
    schemaVersion: 1,
    exportedAt,
    courses: validatedCourses,
  };
}

export function applyImportedProgress(
  storage: Pick<Storage, 'setItem'>,
  payload: ProgressExportPayload,
): number {
  let appliedCount = 0;
  for (const [courseId, entry] of Object.entries(payload.courses)) {
    storage.setItem(buildProgressKey(courseId), JSON.stringify(entry));
    appliedCount += 1;
  }
  return appliedCount;
}
