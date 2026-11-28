import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: [
        'index.html',
        '01-gallery.html',
        '02-video.html',
        '03-feedback.html',
      ],
    },
  },
});