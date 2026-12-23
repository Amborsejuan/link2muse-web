import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/link2muse-web/',
  plugins: [react(), tailwindcss()],
  server: {
    port: 5178,
  },
});
