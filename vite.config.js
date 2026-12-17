import { defineConfig } from 'vite';

// base: './' makes the build work both on Vercel (served at /) and on
// GitHub Pages (served at /<repo-name>/) without any extra config.
export default defineConfig({
  base: './',
});
