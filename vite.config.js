import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api/medglobe': {
        target: 'http://127.0.0.1:5250',
        changeOrigin: true,
      },
    },
  },
})
