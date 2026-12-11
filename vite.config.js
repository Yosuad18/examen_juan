import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const repositoryName = 'examen_juan'

const githubPagesFallback = {
  name: 'github-pages-fallback',
  apply: 'build',
  generateBundle(_, bundle) {
    const indexHtml = bundle['index.html']

    if (indexHtml && indexHtml.type === 'asset') {
      this.emitFile({
        type: 'asset',
        fileName: '404.html',
        source: indexHtml.source,
      })
    }
  },
}

export default defineConfig({
  base: `/${repositoryName}/`,
  plugins: [
    react(),
    tailwindcss(),
    githubPagesFallback,
  ],
})