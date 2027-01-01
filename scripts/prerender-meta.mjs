// After `vite build`: write dist/<route>/index.html for each route with that route's
// title, description, canonical and social tags, so every URL serves the right head
// without JavaScript. Vercel serves these files before the SPA rewrite.
// Blog articles (blogData.js entries with a slug) also get og:image, Article + FAQPage JSON-LD
// and the full article HTML inside #root, so crawlers that don't run JavaScript read the article.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { ROUTE_META, metaFor } from '../src/data/seo.js';
import { FULL_POSTS } from '../src/data/blogData.js';
import { renderMarkdown } from '../src/lib/markdown.js';
import { articleJsonLd } from '../src/lib/articleSchema.js';

export function prerenderMeta(outDir = 'dist') {
const html = readFileSync(`${outDir}/index.html`, 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function withMeta(path, base = html) {
  const m = metaFor(path);
  return base
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(m.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*(")/, `$1${esc(m.description)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${m.url}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(m.title)}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${esc(m.description)}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${m.url}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${esc(m.title)}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*(")/, `$1${esc(m.description)}$2`);
}

for (const path of Object.keys(ROUTE_META)) {
  if (path === '/') { writeFileSync(`${outDir}/index.html`, withMeta('/')); continue; }
  mkdirSync(`${outDir}${path}`, { recursive: true });
  writeFileSync(`${outDir}${path}/index.html`, withMeta(path));
  writeFileSync(`${outDir}${path}.html`, withMeta(path));
  console.log('prerendered head for', path);
}

for (const post of FULL_POSTS) {
  const path = `/blog/${post.slug}`;
  const m = metaFor(path);
  const md = readFileSync(new URL(`../src/content/blog/${post.slug}.md`, import.meta.url), 'utf8');
  const ld = JSON.stringify(articleJsonLd(post, md)).replace(/</g, '\\u003c');
  // The site-wide FAQPage (company FAQ) is replaced by the article's own FAQPage,
  // and the company <noscript> block (with its own H1) by the article itself.
  let page = html
    .replace(/<script type="application\/ld\+json">\s*\{\s*"@context": "https:\/\/schema.org",\s*"@type": "FAQPage"[\s\S]*?<\/script>\s*/, '')
    .replace(/<noscript>[\s\S]*?<\/noscript>\s*/, '');
  page = withMeta(path, page)
    .replace(/(<meta property="og:type" content=")[^"]*(")/, '$1article$2')
    .replace(/(<meta property="og:image" content=")[^"]*(")/, `$1${m.image}$2`)
    .replace(/(<meta name="twitter:image" content=")[^"]*(")/, `$1${m.image}$2`)
    .replace(/(<meta name="twitter:card" content=")[^"]*(")/, '$1summary_large_image$2')
    .replace('</head>',
      `  <meta property="og:image:width" content="${post.imageWidth}" />\n` +
      `    <meta property="og:image:height" content="${post.imageHeight}" />\n` +
      `    <meta property="og:image:alt" content="${esc(post.imageAlt)}" />\n` +
      `    <meta name="twitter:image:alt" content="${esc(post.imageAlt)}" />\n` +
      `    <meta property="article:published_time" content="${post.datePublished}" />\n` +
      `    <meta property="article:modified_time" content="${post.dateModified || post.datePublished}" />\n` +
      `    <link rel="preload" href="${post.image}" as="image" type="image/webp" />\n` +
      `    <script type="application/ld+json">${ld}</script>\n  </head>`)
    .replace('<div id="root"></div>',
      `<div id="root"><article style="max-width:768px;margin:0 auto;padding:24px 16px;font-family:system-ui,sans-serif;line-height:1.7">` +
      `<p><a href="/blog">All guides</a> · ${post.date} · ${post.readTime} · By ${post.author}</p>` +
      `<h1>${esc(post.title)}</h1>` +
      `<img src="${post.image}" alt="${esc(post.imageAlt)}" width="${post.imageWidth}" height="${post.imageHeight}" style="max-width:100%;height:auto" />` +
      `${renderMarkdown(md)}</article></div>`);
  mkdirSync(`${outDir}${path}`, { recursive: true });
  writeFileSync(`${outDir}${path}/index.html`, page);
  writeFileSync(`${outDir}${path}.html`, page);
  console.log('prerendered article', path);
}
}

// Allow `node scripts/prerender-meta.mjs` too.
if (import.meta.url === `file://${process.argv[1]}`) prerenderMeta();
