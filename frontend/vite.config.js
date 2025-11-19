import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': { // Any request starting with /api...
        target: 'http://localhost:5000', // ...will be sent here.
        changeOrigin: true,
      },
    },
  },
})