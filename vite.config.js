
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/js-hw-09/',
  root: 'src/public',
  build: {
    outDir: '../../dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'src/public/index.html'),
        gallery: resolve(import.meta.dirname, 'src/public/01-gallery.html'),
        form: resolve(import.meta.dirname, 'src/public/02-form.html'),
      },
    },
  },
});
