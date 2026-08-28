import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the build works when published under a nested
// path (e.g. GitHub Pages branch/version subdirectories), not only
// at the domain root.
export default defineConfig({
  base: './',
  plugins: [react()],
})
