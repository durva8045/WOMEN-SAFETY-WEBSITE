import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Women Safety Express API (run: cd backend && npm run dev)
      '/api': { target: 'http://localhost:5000', changeOrigin: true },
    },
  },
});
