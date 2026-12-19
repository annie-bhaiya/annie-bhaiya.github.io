// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://divyansh.live',
  output: 'static',
  publicDir: './deployment',
  build: {
    format: 'file'
  }
});
