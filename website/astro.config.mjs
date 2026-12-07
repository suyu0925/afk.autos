import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://afk.autos',
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
