import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the built site works when served from a GitHub Pages
// project subpath (https://<user>.github.io/<repo>/) as well as from a
// custom domain or the root of a user/org page.
export default defineConfig({
  plugins: [react()],
  base: './',
})
