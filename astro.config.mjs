import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://artigas.pages.dev',
  vite: { plugins: [tailwindcss()] },
});
