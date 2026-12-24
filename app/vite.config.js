import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages project site: https://soliman200.github.io/eau-system/
export default defineConfig({
  base: '/eau-system/',
  plugins: [react()],
  build: { outDir: 'dist', assetsDir: 'assets' },
});
