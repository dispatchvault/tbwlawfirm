// Finishing pass over the built HTML, run once after `astro build`.
//
// Most of the site's body markup is captured HTML held in data files, so two
// things are easier to do here, over every page at once, than in each
// fragment:
//
// 1. Alt text. The capture left every image with alt="". Images that carry
//    meaning (people, the logo, association badges, article images) get a
//    description from src/data/image-alts.json or from the article they
//    belong to. Photos that only decorate a section keep alt="".
// 2. FAQ structured data. Any page with an FAQ accordion gets a FAQPage
//    block built from the questions and answers actually on the page, so
//    the markup cannot drift from what a visitor reads.
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const here = (p) => fileURLToPath(new URL(p, import.meta.url));

async function htmlFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await htmlFiles(path)));
    else if (entry.name.endsWith('.html')) out.push(path);
  }
  return out;
}

const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function text(html) {
  return html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|‍/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#39;|&rsquo;|’/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

export function applyAlts(html, alts) {
  return html.replace(/<img\b[^>]*>/g, (tag) => {
    if (!/\salt=""/.test(tag)) return tag;
    const src = /\ssrc="([^"]*)"/.exec(tag)?.[1];
    const alt = src && alts[src];
    return alt ? tag.replace(/\salt=""/, ` alt="${attr(alt)}"`) : tag;
  });
}

// Each accordion item: the question in .acordium-top, the answer in
// .acordium-bottom. Only accordions inside an FAQ list count.
export function faqEntries(html) {
  if (!html.includes('faq-collection')) return [];
  const out = [];
  const item = /<div class="acordium-top"><div>([\s\S]*?)<\/div>[\s\S]*?<div class="acordium-bottom">([\s\S]*?)<\/div><\/div><\/div>/g;
  for (const m of html.matchAll(item)) {
    const question = text(m[1]);
    const answer = text(m[2]);
    if (question && answer && !out.some((e) => e.name === question)) {
      out.push({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } });
    }
  }
  return out;
}

// The questions go on the page's own FAQPage node, so the page is described
// once; a page with an accordion but no such node gets a node of its own.
export function addFaqSchema(html) {
  const entries = faqEntries(html);
  if (entries.length === 0) return html;
  const script = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/;
  const found = script.exec(html);
  const canonical = /<link rel="canonical" href="([^"]*)"/.exec(html)?.[1];
  const data = found ? JSON.parse(found[1]) : { '@context': 'https://schema.org', '@graph': [] };
  const graph = data['@graph'] ?? [];
  let node = graph.find((n) => n['@type'] === 'FAQPage');
  if (!node) {
    node = { '@type': 'FAQPage', ...(canonical ? { '@id': `${canonical}#faq`, url: canonical } : {}) };
    graph.push(node);
  }
  node.mainEntity = entries;
  data['@graph'] = graph;
  const tag = `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
  return found ? html.replace(found[0], () => tag) : html.replace('</head>', () => `${tag}</head>`);
}

export default function aeo() {
  return {
    name: 'tbw-aeo',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const alts = JSON.parse(await readFile(here('../data/image-alts.json'), 'utf8'));
        // article images describe their article
        for (const file of ['../data/posts.json', '../data/posts-archive.json']) {
          for (const post of JSON.parse(await readFile(here(file), 'utf8'))) {
            for (const key of ['heroImage', 'thumbImage']) {
              if (post[key] && !alts[post[key]]) alts[post[key]] = post.title;
            }
          }
        }
        let altCount = 0;
        let faqPages = 0;
        for (const file of await htmlFiles(fileURLToPath(dir))) {
          const before = await readFile(file, 'utf8');
          const withAlts = applyAlts(before, alts);
          const after = addFaqSchema(withAlts);
          if (withAlts !== before) altCount++;
          if (after !== withAlts) faqPages++;
          if (after !== before) await writeFile(file, after);
        }
        logger.info(`alt text on ${altCount} pages, FAQ structured data on ${faqPages}`);
      },
    },
  };
}
