// Tiny dependency-free Markdown -> HTML renderer for blog articles.
// Used in the browser (BlogPostPage) and at build time (scripts/prerender-meta.mjs),
// so both produce exactly the same article HTML.
// Supports: ## / ### / #### headings (with ids), paragraphs, - / * lists, 1. lists,
// GFM tables, --- rules, **bold**, *italic*, `code`, [text](url) and bare https URLs.
// Article files hold the body only: the H1 comes from src/data/blogData.js.

const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const slugify = (s) =>
  s.toLowerCase().replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

function link(href, text) {
  const internal = href.startsWith('/') || href.startsWith('#');
  const mail = href.startsWith('mailto:');
  const attrs = internal || mail ? '' : ' target="_blank" rel="noopener noreferrer"';
  return `<a href="${href}"${attrs}>${text}</a>`;
}

export function inline(src) {
  const slots = [];
  const keep = (html) => `\u0000${slots.push(html) - 1}\u0000`;
  let s = src;
  s = s.replace(/`([^`]+)`/g, (_, c) => keep(`<code>${escapeHtml(c)}</code>`));
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, h) => keep(link(escapeHtml(h), inline(t))));
  s = s.replace(/https?:\/\/[^\s<)]+[^\s<).,;:!?]/g, (u) => keep(link(escapeHtml(u), escapeHtml(u))));
  s = escapeHtml(s);
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => slots[Number(i)]);
}

const isTableRow = (l) => /^\s*\|.*\|\s*$/.test(l);
const cells = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());

export function renderMarkdown(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }

    const h = line.match(/^(#{2,4})\s+(.*)$/);
    if (h) {
      const level = h[1].length;
      const html = inline(h[2].trim());
      out.push(`<h${level} id="${slugify(h[2])}">${html}</h${level}>`);
      i++; continue;
    }
    if (/^\s*(-{3,}|\*{3,})\s*$/.test(line)) { out.push('<hr />'); i++; continue; }

    if (isTableRow(line) && lines[i + 1] && /^\s*\|?\s*:?-{3,}/.test(lines[i + 1])) {
      const head = cells(line);
      i += 2;
      const rows = [];
      while (i < lines.length && isTableRow(lines[i])) { rows.push(cells(lines[i])); i++; }
      out.push(
        '<div class="table-wrap"><table><thead><tr>' +
          head.map((c) => `<th scope="col">${inline(c)}</th>`).join('') +
          '</tr></thead><tbody>' +
          rows.map((r) => '<tr>' + r.map((c, j) => (j === 0 ? `<th scope="row">${inline(c)}</th>` : `<td>${inline(c)}</td>`)).join('') + '</tr>').join('') +
          '</tbody></table></div>'
      );
      continue;
    }

    if (/^\s*[-*]\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*[-*]\s+/, '')); i++; }
      out.push('<ul>' + items.map((t) => `<li>${inline(t)}</li>`).join('') + '</ul>');
      continue;
    }
    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*\d+\.\s+/, '')); i++; }
      out.push('<ol>' + items.map((t) => `<li>${inline(t)}</li>`).join('') + '</ol>');
      continue;
    }

    const para = [];
    while (
      i < lines.length && lines[i].trim() &&
      !/^(#{2,4})\s/.test(lines[i]) && !/^\s*[-*]\s+/.test(lines[i]) && !/^\s*\d+\.\s+/.test(lines[i]) &&
      !isTableRow(lines[i]) && !/^\s*(-{3,}|\*{3,})\s*$/.test(lines[i])
    ) { para.push(lines[i].trim()); i++; }
    out.push(`<p>${inline(para.join(' '))}</p>`);
  }
  return out.join('\n');
}

// Questions and answers under the "## Frequently Asked Questions" heading (### question, then text),
// for the FAQPage JSON-LD. Answers are plain text.
export function extractFaq(md) {
  const m = md.split(/^##\s+Frequently Asked Questions\s*$/m)[1];
  if (!m) return [];
  const section = m.split(/^##\s/m)[0];
  return section
    .split(/^###\s+/m)
    .slice(1)
    .map((block) => {
      const [q, ...rest] = block.split('\n');
      const a = rest.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/[*`]/g, '').replace(/\s+/g, ' ').trim();
      return { q: q.trim(), a };
    })
    .filter((f) => f.q && f.a);
}

export const wordCount = (md) => md.split(/\s+/).filter(Boolean).length;
