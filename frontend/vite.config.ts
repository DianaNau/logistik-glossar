import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  server: {
    proxy: {
      // localhost:5173/api/... → localhost:3000/api/...
      '/api': 'http://localhost:3000',
    },
  },
})