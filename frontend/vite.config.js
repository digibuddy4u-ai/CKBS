import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
  css: {
    // Isolate PostCSS config so Vite does not inherit any parent directory postcss.config.js
    postcss: {
      plugins: [],
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (
            id.includes('node_modules/three') ||
            id.includes('node_modules/@react-three')
          ) {
            return 'three-vendor';
          }
          if (
            id.includes('node_modules/gsap') ||
            id.includes('node_modules/@gsap') ||
            id.includes('node_modules/framer-motion') ||
            id.includes('node_modules/lenis')
          ) {
            return 'motion-vendor';
          }
          if (
            id.includes('node_modules/react-router') ||
            id.includes('node_modules/react-helmet-async')
          ) {
            return 'router-vendor';
          }
          return undefined;
        },
      },
    },
  },
});
