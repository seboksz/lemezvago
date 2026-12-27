// @ts-check
import { defineConfig } from 'astro/config';

import preact from '@astrojs/preact';

// https://astro.build/config
export default defineConfig({
  site: 'https://lemezvago.netlify.app',
  devToolbar: { enabled: false },
  integrations: [preact()]
});
