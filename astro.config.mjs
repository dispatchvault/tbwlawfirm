// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import aeo from './src/integrations/aeo.mjs';
import { readFileSync } from 'node:fs';

// article dates, so the sitemap can say when each post last changed
const postDates = Object.fromEntries(
  ['posts.json', 'posts-archive.json'].flatMap((f) =>
    JSON.parse(readFileSync(new URL(`./src/data/${f}`, import.meta.url), 'utf8'))
      .filter((p) => p.date)
      .map((p) => [`/blog/${p.slug}`, p.date])
  )
);

// https://astro.build/config
export default defineConfig({
  site: 'https://www.tbwlawfirm.com',
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'file'
  },
  vite: {
    build: {
      // keep site.css readable in the build; minification buys little here
      cssMinify: false,
      // don't inline small images so /images/* URLs stay stable
      assetsInlineLimit: 0
    }
  },
  integrations: [
    sitemap({
      // not for search results: the error page and a duplicate of /success-stories
      filter: (page) => !/\/(404|success-stories--2)$/.test(page),
      serialize(item) {
        const date = postDates[new URL(item.url).pathname];
        return date ? { ...item, lastmod: new Date(date).toISOString() } : item;
      }
    }),
    aeo()
  ]
});
