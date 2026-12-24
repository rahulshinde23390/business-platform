import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  root: '.',
  publicDir: 'public',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        services: resolve(__dirname, 'services.html'),
        solutions: resolve(__dirname, 'solutions.html'),
        industries: resolve(__dirname, 'industries.html'),
        technology: resolve(__dirname, 'technology.html'),
        whyUs: resolve(__dirname, 'why-us.html'),
        contact: resolve(__dirname, 'contact.html'),
      },
    },
  },
});
