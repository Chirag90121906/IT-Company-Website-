import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  build: {
    target: 'es2020',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react-dom') || id.includes('/react/')) return 'react-vendor'
            if (id.includes('react-router')) return 'router'
            if (id.includes('react-hook-form') || id.includes('@hookform') || id.includes('/zod/')) return 'forms'
            if (id.includes('lucide-react')) return 'icons'
            if (id.includes('/motion/')) return 'motion'
          }
          return undefined
        },
      },
    },
  },
})