import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'

const root = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/assets/rb/',
  build: {
    outDir: path.resolve(root, '../assets/rb'),
    emptyOutDir: true,
    cssCodeSplit: false,
    sourcemap: false,
    rollupOptions: {
      input: path.resolve(root, 'src/islands/main.tsx'),
      output: {
        format: 'es',
        entryFileNames: 'rb-islands.js',
        chunkFileNames: (chunk) => {
          const id = chunk.facadeModuleId || chunk.name || ''
          if (id.includes('reactbits/Silk')) return 'Silk.js'
          return '[name].js'
        },
        assetFileNames: (asset) => {
          if (asset.names?.some((name) => name.endsWith('.css')) || asset.name?.endsWith('.css')) {
            return 'rb-islands.css'
          }
          return '[name][extname]'
        },
      },
    },
  },
})
