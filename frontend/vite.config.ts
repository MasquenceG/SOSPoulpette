import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Base « / » partout (local, Azure, sos-poulpette.masquence.fr). BASE_PATH permet de servir le site sous un sous-chemin si besoin.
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
