import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, MessageCircle, Mail } from 'lucide-react';
import { PageHeader } from '../components/ui';
import { postBySlug, FULL_POSTS } from '../data/blogData';
import { renderMarkdown } from '../lib/markdown';

// Article bodies live in src/content/blog/<slug>.md and load on demand (one small chunk each).
const BODIES = import.meta.glob('../content/blog/*.md', { query: '?raw', import: 'default' });

export default function BlogPostPage({ onOpenAuditModal }) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const post = postBySlug(slug);
  const [html, setHtml] = useState('');

  useEffect(() => {
    let alive = true;
    setHtml('');
    const load = BODIES[`../content/blog/${slug}.md`];
    if (load) load().then((md) => alive && setHtml(renderMarkdown(md)));
    return () => { alive = false; };
  }, [slug]);

  // Internal links inside the article body navigate in-app instead of reloading the page.
  const onBodyClick = (e) => {
    const a = e.target.closest('a');
    const href = a && a.getAttribute('href');
    if (href && href.startsWith('/') && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
      e.preventDefault();
      navigate(href);
    }
  };

  if (!post) {
    return (
      <div>
        <PageHeader title="Article not found" intro="This guide may have moved. See all our guides for creators." />
        <div className="wrap pb-16"><Link to="/blog" className="btn-primary">All guides</Link></div>
      </div>
    );
  }

  const more = FULL_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article>
      <PageHeader title={post.title}>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-white">
          <Link to="/blog" className="inline-flex items-center gap-1.5 font-semibold text-white underline-offset-4 hover:underline">
            <ArrowLeft size={16} aria-hidden="true" /> All guides
          </Link>
          <span className="inline-flex items-center gap-1.5"><Calendar size={15} aria-hidden="true" /><time dateTime={post.datePublished}>{post.date}</time></span>
          <span className="inline-flex items-center gap-1.5"><Clock size={15} aria-hidden="true" />{post.readTime}</span>
          <span>By {post.author}</span>
        </div>
      </PageHeader>

      <div className="wrap -mt-16 pb-16">
        <div className="panel mx-auto max-w-3xl overflow-hidden">
          <img
            src={post.image}
            srcSet={`${post.imageSmall} 400w, ${post.image} 1200w`}
            sizes="(min-width: 800px) 768px, 100vw"
            alt={post.imageAlt}
            width={post.imageWidth}
            height={post.imageHeight}
            fetchPriority="high"
            decoding="async"
            className="block h-auto w-full bg-background"
          />
          {post.imageCredit && (
            <p className="px-5 pt-2 text-xs text-ink-muted sm:px-10">
              Photo: <a href={post.imageCredit.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{post.imageCredit.name} on {post.imageCredit.source}</a>. Logo shown for editorial identification only; Falcus Media is not affiliated with or endorsed by the platform.
            </p>
          )}
          <div className="px-5 py-8 sm:px-10 sm:py-10">
            {html ? (
              <div className="article-body" onClick={onBodyClick} dangerouslySetInnerHTML={{ __html: html }} />
            ) : (
              <div className="min-h-[60vh]" aria-busy="true" />
            )}

            <div className="mt-10 rounded-xl border border-border bg-brand-soft p-5 sm:p-6">
              <h2 className="text-xl font-bold text-foreground">Want a free page audit?</h2>
              <p className="mt-1 text-ink-muted">Send us your channel or Page and we will tell you what to fix first. No password needed, no guaranteed results.</p>
              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <a href="https://wa.me/2349035250086" target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <MessageCircle size={18} aria-hidden="true" /> WhatsApp +234 903 525 0086
                </a>
                <a href="mailto:support@falcusmedia.com" className="btn-secondary">
                  <Mail size={18} aria-hidden="true" /> support@falcusmedia.com
                </a>
                <button type="button" onClick={onOpenAuditModal} className="btn-ghost">Request online</button>
              </div>
            </div>
          </div>
        </div>

        {more.length > 0 && (
          <div className="mx-auto mt-10 max-w-3xl">
            <h2 className="mb-4 text-xl font-bold text-foreground">More guides</h2>
            <div className="panel divide-y divide-border">
              {more.map((p) => (
                <Link key={p.slug} to={`/blog/${p.slug}`} className="group flex items-center gap-4 px-4 py-4 hover:bg-subtle sm:px-5">
                  <img src={p.imageSmall} alt="" width="96" height="54" loading="lazy" decoding="async" className="h-14 w-24 shrink-0 rounded-lg bg-background object-cover" />
                  <div className="min-w-0">
                    <h3 className="font-semibold leading-snug text-foreground underline-offset-4 group-hover:underline">{p.title}</h3>
                    <p className="mt-0.5 text-sm text-ink-muted">{p.readTime}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
