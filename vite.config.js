import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/js-hw-09/',
  input: {
    gallery: resolve(
      import.meta.dirname,
      'src/public/01-gallery.html'
    ),
    form: resolve(
      import.meta.dirname,
      'src/public/02-form.html'
    ),
    home: resolve(
      import.meta.dirname,
      'src/public/index.html'
    ),
  },
});
