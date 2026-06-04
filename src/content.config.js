import { glob } from 'astro/loaders'
import { defineCollection } from 'astro:content'

export const partials = defineCollection({
  loader: glob({
    base: './src/content/partials',
    pattern: '**/*.{md,mdx}',
  }),
})

export const blog = defineCollection({
  loader: glob({
    base: './src/content/blog',
    pattern: '**/*.{md,mdx}',
  }),
})

export const collections = { partials, blog }
