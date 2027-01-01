import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import Hero from '../components/Hero';
import ProofGallery from '../components/ProofGallery';
import CreatorsSection from '../components/CreatorsSection';
import { Section, SectionTitle, RowsPanel } from '../components/ui';
import { CASE_STUDIES } from '../data/caseStudies';
import { BLOG_POSTS } from '../data/blogData';
import { TRUST_FAQS, CLIENT_PROTECTION } from '../data/companyData';

const SERVICES = [
  {
    title: 'Creator Page monetization',
    body: 'We run your Page’s monetization through Meta’s tools, keep the books, and pay you your share under a written revenue split.'
  },
  {
    title: 'Creators where monetization isn’t open',
    body: 'In Cameroon, Zambia, Zimbabwe and similar markets, your Page earns through our Nigeria-based management. Creators typically keep 75–80%.'
  },
  {
    title: 'Content and short-form video',
    body: 'Planning, hooks and editing notes for Reels, long videos, TikTok and YouTube Shorts, built around what Meta’s programmes pay for.'
  },
  {
    title: 'Meta and Google ads',
    body: 'Campaigns set up and managed for leads and sales, with a plain report on what your budget did.'
  },
  {
    title: 'Account appeals',
    body: 'We audit the restriction, prepare the evidence and file through Meta’s standard appeal channels. Meta decides the outcome, so we never promise one.'
  }
];

export default function HomePage({ onOpenAuditModal }) {
  const results = CASE_STUDIES.slice(0, 4);
  const posts = BLOG_POSTS.slice(0, 3);
  const faqs = TRUST_FAQS.slice(0, 5);

  return (
    <>
      <Hero onOpenAuditModal={onOpenAuditModal} />

      <ProofGallery />

      {/* What we do: heading left, rows panel right (portal pattern) */}
      <Section id="services">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
          <div>
            <h2 className="text-[24px] font-bold leading-tight text-foreground sm:text-[30px]">What we do for creators and brands</h2>
            <p className="mt-2 text-ink-muted sm:text-lg">
              Page management, monetization and growth across Africa, done inside Meta’s rules. We don’t sell accounts, followers or views.
            </p>
            <Link to="/services" className="btn-secondary mt-5">
              All services <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <RowsPanel rows={SERVICES} label="Services" />
        </div>
      </Section>

      {/* Client protection */}
      <Section id="protection">
        <div className="panel p-5 sm:p-8">
          <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
            <div>
              <h2 className="text-[24px] font-bold leading-tight text-foreground sm:text-[30px]">Your Page stays yours</h2>
              <p className="mt-2 text-ink-muted sm:text-lg">How we protect the creators and businesses who trust us with their accounts.</p>
              <Link to="/company" className="link mt-4 inline-flex min-h-[44px] items-center gap-1">
                Check our CAC registration <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <ul className="space-y-4">
              {CLIENT_PROTECTION.map((c) => (
                <li key={c} className="flex gap-3">
                  <ShieldCheck size={20} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
                  <span className="text-foreground">{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Documented results: a ledger, one row per result */}
      <Section id="results">
        <SectionTitle
          title="Documented results"
          intro="Figures from our own records. We don’t publish made-up case studies."
          action={<Link to="/case-studies" className="btn-secondary">All results <ArrowRight size={16} aria-hidden="true" /></Link>}
        />
        <div className="panel divide-y divide-border">
          {results.map((s) => (
            <div key={s.id} className="grid gap-1 px-5 py-4 sm:grid-cols-[180px_1fr] sm:gap-6">
              <p className="tabular text-[26px] font-bold leading-tight text-foreground">{Object.values(s.metrics)[0]}</p>
              <div>
                <h3 className="font-semibold text-foreground">{s.title}</h3>
                <p className="mt-0.5 text-ink-muted">{s.result}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <CreatorsSection />

      {/* FAQ */}
      <Section id="faq">
        <SectionTitle
          title="Questions creators ask us"
          action={<Link to="/services#faq" className="btn-secondary">More answers <ArrowRight size={16} aria-hidden="true" /></Link>}
        />
        <div className="panel divide-y divide-border">
          {faqs.map((f) => (
            <details key={f.q} className="group px-5">
              <summary className="flex min-h-[56px] list-none items-center justify-between gap-4 py-3 font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                <span>{f.q}</span>
                <span className="text-2xl leading-none text-ink-muted transition-transform duration-200 group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="pb-4 text-ink-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* Guides: a list, not a card grid */}
      <Section id="guides">
        <SectionTitle
          title="Guides for creators"
          action={<Link to="/blog" className="btn-secondary">All guides <ArrowRight size={16} aria-hidden="true" /></Link>}
        />
        <div className="panel divide-y divide-border">
          {posts.map((p) => (
            <Link key={p.id} to={p.slug ? `/blog/${p.slug}` : '/blog'} className="group flex items-center gap-4 px-4 py-4 hover:bg-subtle sm:px-5">
              <img src={p.imageSmall || p.image.replace('w=800', 'w=240')} alt="" width="96" height="64" loading="lazy" decoding="async" className="h-16 w-24 shrink-0 rounded-lg bg-background object-cover" />
              <div className="min-w-0">
                <h3 className="font-semibold leading-snug text-foreground group-hover:underline underline-offset-4">{p.title}</h3>
                <p className="mt-0.5 text-sm text-ink-muted">{p.readTime}</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
