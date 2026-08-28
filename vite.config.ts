import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages project site: https://<user>.github.io/<repo>/
// Override with VITE_BASE_PATH=/ for a custom domain at the root.
function pagesBase(): string {
  if (process.env.VITE_BASE_PATH) return process.env.VITE_BASE_PATH
  const repo = process.env.GITHUB_REPOSITORY?.split('/')[1]
  if (repo) return `/${repo}/`
  return '/'
}

export default defineConfig({
  base: pagesBase(),
  plugins: [react()],
})
