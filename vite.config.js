import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// On GitHub Pages the site lives at /<repo-name>/, so the workflow sets BASE_PATH.
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH ?? '/',
});
