import { defineConfig } from 'eslint/config'
import next from 'eslint-config-next/core-web-vitals'
import prettier from 'eslint-plugin-prettier/recommended'
import tailwind from 'eslint-plugin-tailwindcss'

const globalClasses = ['wrap', 'split', 'block-space', 'section-head', 'eyebrow', 'action', 'hero', 'intro', 'reader', 'facts', 'tracks', 'syllabus', 'schedule', 'line', 'labels', 'ink', 'contact', 'enrollment']

export default defineConfig([
  next,
  tailwind.configs.recommended,
  {
    files: tailwind.configs.recommended.files,
    settings: { tailwindcss: { cssConfigPath: './app/globals.css' } },
    rules: { 'tailwindcss/no-custom-classname': ['warn', { whitelist: globalClasses }] }
  },
  prettier
])
