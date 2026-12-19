import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // GitHub Pages project site uses /tech-blog/ (set VITE_BASE in CI).
  base: process.env.VITE_BASE || '/',
});