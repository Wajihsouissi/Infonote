import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';
import { existsSync } from 'node:fs';

// Keep the imported beta components on the same React instance as this page.
// The checkout can use its existing root install or a website-local install.
const dependencyRoot = existsSync(resolve(__dirname, 'node_modules/react')) ? __dirname : resolve(__dirname, '..');

export default defineConfig({
  plugins: [react()],
  base: './',
  resolve: {
    dedupe: ['react', 'react-dom'],
    alias: [
      { find: /^react$/, replacement: resolve(dependencyRoot, 'node_modules/react') },
      { find: /^react-dom$/, replacement: resolve(dependencyRoot, 'node_modules/react-dom') },
      { find: /^clsx$/, replacement: resolve(dependencyRoot, 'node_modules/clsx') },
      { find: /^lucide-react$/, replacement: resolve(dependencyRoot, 'node_modules/lucide-react') },
    ],
  },
  server: { fs: { allow: [resolve(__dirname, '..')] } },
});
