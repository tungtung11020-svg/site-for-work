import { defineConfig } from 'vite';
import { fileURLToPath, URL } from 'node:url';

const resolveFromRoot = (path: string) => fileURLToPath(new URL(path, import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      '@': resolveFromRoot('./src'),
      '@styles': resolveFromRoot('./src/styles'),
      '@shared': resolveFromRoot('./src/shared'),
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: resolveFromRoot('./index.html'),
        services: resolveFromRoot('./services.html'),
        works: resolveFromRoot('./works.html'),
      },
    },
  },
});
