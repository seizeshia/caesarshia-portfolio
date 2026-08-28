import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitLab Pages serves at https://<user>.gitlab.io/<project>/
// Override with VITE_BASE_PATH=/ when using a custom domain at the root.
const base =
  process.env.VITE_BASE_PATH ??
  (process.env.CI ? `/${process.env.CI_PROJECT_NAME}/` : '/')

export default defineConfig({
  base,
  plugins: [react()],
})
