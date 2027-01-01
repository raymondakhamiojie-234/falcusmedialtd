import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { metaFor } from '../data/seo';

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

// Keeps the head tags in step with the route on client-side navigation.
// The first load already has the right tags from the prerendered HTML.
export default function Seo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const m = metaFor(pathname);
    document.title = m.title;
    setMeta('meta[name="description"]', 'content', m.description);
    setMeta('link[rel="canonical"]', 'href', m.url);
    setMeta('meta[property="og:title"]', 'content', m.title);
    setMeta('meta[property="og:description"]', 'content', m.description);
    setMeta('meta[property="og:url"]', 'content', m.url);
    setMeta('meta[name="twitter:title"]', 'content', m.title);
    setMeta('meta[name="twitter:description"]', 'content', m.description);
    setMeta('meta[property="og:image"]', 'content', m.image);
    setMeta('meta[name="twitter:image"]', 'content', m.image);
    setMeta('meta[property="og:type"]', 'content', m.type);
    setMeta('meta[name="twitter:card"]', 'content', m.type === 'article' ? 'summary_large_image' : 'summary');
  }, [pathname]);
  return null;
}
