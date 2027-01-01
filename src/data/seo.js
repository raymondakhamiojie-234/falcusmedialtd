// Per-route <title>, meta description and canonical. Used at runtime (src/components/Seo.jsx)
// and at build time (scripts/prerender-meta.mjs writes dist/<route>/index.html with these tags,
// so crawlers that don't run JavaScript still get the right head for each page).
import { postBySlug } from './blogData.js';

export const SITE = 'https://www.falcusmedia.com';
export const DEFAULT_IMAGE = SITE + '/logo.webp';

export const ROUTE_META = {
  '/': {
    title: 'Falcus Media Ltd | Facebook Creator Monetization Management (CAC RC 7022717)',
    description: 'Falcus Media Ltd (CAC RC 7022717) manages Facebook creator Pages and monetization for African creators. Jan–Oct 2026: US$261K+ creator earnings managed, US$179.8K+ paid out.'
  },
  '/about': {
    title: 'About Falcus Media Ltd | Creator Page Management Since 2023',
    description: 'Who we are: a CAC-registered Nigerian company (RC 7022717) managing Facebook creator Pages and paying creators their share. Meta-verified business, operating since 2023.'
  },
  '/services': {
    title: 'Services and FAQ | Falcus Media Ltd',
    description: 'Creator Page monetization, content and short-form video, Meta and Google ads, and account appeals through Meta’s standard channels. We never ask for your password.'
  },
  '/case-studies': {
    title: 'Results and Proof of Earnings | Falcus Media Ltd',
    description: 'Documented results from our books: US$500K+ creator earnings managed in 2025, US$261K+ managed and US$179.8K+ paid out Jan–Oct 2026, with Meta earnings screenshots.'
  },
  '/blog': {
    title: 'Creator Guides: Facebook, YouTube, TikTok | Falcus Media',
    description: 'Plain guides for creators: Facebook content monetization, restricted Pages and appeals, YouTube Partner Program rules and TikTok Creator Rewards eligibility.'
  },
  '/contact': {
    title: 'Contact Falcus Media Ltd | WhatsApp +234 903 525 0086',
    description: 'Talk to Falcus Media Ltd about creator Page monetization, ads or an account appeal. Email support@falcusmedia.com or WhatsApp +234 903 525 0086.'
  },
  '/company': {
    title: 'Company Information | FALCUS MEDIA LTD, CAC RC 7022717',
    description: 'Registration facts you can check: FALCUS MEDIA LTD, CAC RC 7022717, incorporated 20 June 2023 under CAMA 2020, directors, tax registration and Meta status.'
  },
  '/privacy': {
    title: 'Privacy Policy | Falcus Media Ltd',
    description: 'How Falcus Media Ltd collects, uses and protects your information.'
  },
  '/terms': {
    title: 'Terms of Service | Falcus Media Ltd',
    description: 'The terms that apply when you work with Falcus Media Ltd, including fees, refunds and no guaranteed outcomes.'
  }
};

// Full blog articles (src/data/blogData.js entries with a slug) get their own head.
export function postMeta(post) {
  return {
    title: post.metaTitle,
    description: post.description,
    url: `${SITE}/blog/${post.slug}`,
    image: SITE + post.image,
    imageAlt: post.imageAlt,
    type: 'article',
  };
}

export function metaFor(path) {
  const clean = path.replace(/\/+$/, '') || '/';
  const m = clean.match(/^\/blog\/([a-z0-9-]+)$/);
  const post = m && postBySlug(m[1]);
  if (post) return postMeta(post);
  return { image: DEFAULT_IMAGE, type: 'website', ...(ROUTE_META[clean] || ROUTE_META['/']), url: SITE + (clean === '/' ? '/' : clean) };
}
