// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/hair-oil/', // <-- must match your repo name, including leading and trailing slash
  plugins: [react()],
});
