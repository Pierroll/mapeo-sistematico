import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'  // Agrega esto si no está

export default defineConfig({
  plugins: [react()],
  base: '/mapeo-sistematico/',  // Para GitHub Pages
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),  // Esto resuelve '@/components/ui'
    },
  },
})