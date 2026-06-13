import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Project page served from https://lorenzocolombani.github.io/tone-illusion/
// `base` MUST match the repo name so built asset URLs resolve under the subpath.
export default defineConfig({
  base: '/tone-illusion/',
  plugins: [react()],
})
