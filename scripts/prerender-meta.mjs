// After `vite build`: write dist/<route>/index.html for each route with that route's
// title, description, canonical and social tags, so every URL serves the right head
// without JavaScript. Vercel serves these files before the SPA rewrite.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { ROUTE_META, metaFor } from '../src/data/seo.js';

export function prerenderMeta(outDir = 'dist') {
const html = readFileSync(`${outDir}/index.html`, 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function withMeta(path) {
  const m = metaFor(path);
  return html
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
}

// Allow `node scripts/prerender-meta.mjs` too.
if (import.meta.url === `file://${process.argv[1]}`) prerenderMeta();
