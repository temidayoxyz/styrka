import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/styrka/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        training: resolve(__dirname, 'training.html'),
        coaches: resolve(__dirname, 'coaches.html'),
        contact: resolve(__dirname, 'contact.html')
      }
    }
  }
})
