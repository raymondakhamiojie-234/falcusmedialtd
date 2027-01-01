// JSON-LD for a blog article page: Article + FAQPage (from the article's FAQ section) + BreadcrumbList.
// Written into the prerendered head by scripts/prerender-meta.mjs.
import { SITE } from '../data/seo.js';
import { extractFaq, wordCount } from './markdown.js';

export function articleJsonLd(post, md) {
  const url = `${SITE}/blog/${post.slug}`;
  const graph = [
    {
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: post.title,
      description: post.description,
      image: [SITE + post.image],
      datePublished: post.datePublished,
      dateModified: post.dateModified || post.datePublished,
      inLanguage: 'en-NG',
      wordCount: wordCount(md),
      keywords: post.tags.join(', '),
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
      author: { '@type': 'Organization', name: 'Falcus Media Ltd', url: `${SITE}/` },
      publisher: { '@id': `${SITE}/#organization` },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog` },
        { '@type': 'ListItem', position: 3, name: post.title, item: url },
      ],
    },
  ];
  const faq = extractFaq(md);
  if (faq.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
