import { z } from 'astro/zod';

export const courseTrackSchema = z.enum(['introducao', 'curriculo']);

export const courseSchema = z.object({
  track: courseTrackSchema,
  stageOrSemester: z.string().min(1),
  stack: z.array(z.string().min(1)).min(1),
  university: z.string().min(1),
  originalTitle: z.string().min(1),
  language: z.string().min(1),
  estimatedHours: z.number().positive(),
  prerequisites: z.array(z.string().min(1)).default([]),
  optional: z.boolean().default(false),
});

export type CourseTrack = z.infer<typeof courseTrackSchema>;
export type CourseFrontmatter = z.infer<typeof courseSchema>;

export function isEnglishCourse(language: string): boolean {
  return /ingl[eê]s|\ben\b/i.test(language);
}
