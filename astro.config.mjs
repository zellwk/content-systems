// @ts-check
import { defineConfig } from 'astro/config'
import { fileURLToPath } from 'node:url'

import mdx from '@astrojs/mdx'
import node from '@astrojs/node'
import tailwindcss from '@tailwindcss/vite'

// https://astro.build/config
export default defineConfig({
  // Output stays static by default.
  output: 'static',
  adapter: node({ mode: 'standalone' }),
  integrations: [mdx()],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  },
})
