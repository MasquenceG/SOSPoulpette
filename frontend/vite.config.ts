import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// « / » en local, « /SOSPoulpette/ » sur GitHub Pages (BASE_PATH posé par le workflow).
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
  },
  build: {
    outDir: 'dist',
  },
})
