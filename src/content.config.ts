import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { courseSchema } from './lib/course';

export type { CourseFrontmatter } from './lib/course';
export { courseSchema };

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        course: courseSchema.optional(),
      }),
    }),
  }),
};
