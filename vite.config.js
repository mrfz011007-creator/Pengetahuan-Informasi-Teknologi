import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// GitHub Pages project URLs use /<repository>/; the workflow supplies the
// repository name. Local development and custom domains use the root path.
const repository = process.env.GITHUB_REPOSITORY?.split('/')[1]
const base = process.env.GITHUB_ACTIONS && repository ? `/${repository}/` : '/'

export default defineConfig({
  plugins: [react()],
  base,
})
