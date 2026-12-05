import { defineConfig } from 'astro/config';

const rawBase = process.env.SITE_BASE || '/';
const base = rawBase.startsWith('/') ? rawBase : `/${rawBase}`;
const normalizedBase = base.endsWith('/') ? base : `${base}/`;
const site = process.env.SITE_URL || 'https://gameaipro.jsky.wiki';

export default defineConfig({
  site,
  base: normalizedBase,
  output: 'static',
  trailingSlash: 'always',
  markdown: {
    shikiConfig: {
      theme: 'github-dark-dimmed',
    },
  },
});
