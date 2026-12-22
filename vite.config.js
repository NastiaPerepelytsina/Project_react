import { defineConfig } from 'vite';

export default defineConfig({
  // Set VITE_BASE_PATH to '/repository-name/' for project GitHub Pages.
  // User/organization Pages sites should use '/'.
  base: process.env.VITE_BASE_PATH || '/',
  esbuild: {
    jsx: 'automatic',
  },
});
