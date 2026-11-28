import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './', // Ensures relative asset paths for GitHub Pages and static deployments
  server: {
    port: 3000,
  },
  build: {
    outDir: 'docs',
    sourcemap: false,
  }
})
