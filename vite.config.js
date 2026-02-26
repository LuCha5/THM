import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
    open: true,
    proxy: {
      '/api/thm': {
        target: 'https://tryhackme.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/thm/, '/api/v2'),
        secure: false,
      }
    }
  }
})
