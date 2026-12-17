// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://giggleding.loc.cc',
  devToolbar: { enabled: false },
  build: {
    inlineStylesheets: 'auto',
  },
});
