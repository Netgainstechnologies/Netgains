import { defineConfig } from 'vite'
import type { Plugin } from 'vite'
import fs from 'node:fs'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { vitePrerenderPlugin } from 'vite-prerender-plugin'
import {
  approvedCanonicalPaths,
  renderSitemap,
} from './src/app/utils/routeMetadata'

function generatedSitemapPlugin(): Plugin {
  return {
    name: 'netgains-generated-sitemap',
    configureServer(server) {
      server.middlewares.use('/sitemap.xml', (_request, response) => {
        response.statusCode = 200
        response.setHeader('Content-Type', 'application/xml; charset=utf-8')
        response.end(renderSitemap())
      })
    },
    closeBundle() {
      const outputPath = path.resolve(__dirname, 'dist/sitemap.xml')
      fs.mkdirSync(path.dirname(outputPath), { recursive: true })
      fs.writeFileSync(outputPath, renderSitemap())
    },
  }
}

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    generatedSitemapPlugin(),

    vitePrerenderPlugin({
      renderTarget: '#root',
      prerenderScript: path.resolve(__dirname, './src/prerender.tsx'),
      additionalPrerenderRoutes: approvedCanonicalPaths,
    }),
  ],

  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
// import { defineConfig } from 'vite'
// import path from 'path'
// import tailwindcss from '@tailwindcss/vite'
// import react from '@vitejs/plugin-react'

// export default defineConfig({
//   plugins: [
//     // The React and Tailwind plugins are both required for Make, even if
//     // Tailwind is not being actively used – do not remove them
//     react(),
//     tailwindcss(),
//   ],
//   resolve: {
//     alias: {
//       // Alias @ to the src directory
//       '@': path.resolve(__dirname, './src'),
//     },
//   },
// })
