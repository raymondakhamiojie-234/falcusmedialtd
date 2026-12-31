import React from 'react';

// Headline figures from Falcus Media Ltd's own records.
export const HERO_STATS = [
  { value: 'US$500K+', label: 'Creator earnings we managed in 2025. More than 10 Pages earned over US$10K a month.' },
  { value: 'US$261K+', label: 'Creator earnings managed, January to October 2026.' },
  { value: 'US$179.8K+', label: 'Paid out to creators, January to October 2026.' },
  { value: '≈247', label: 'Creator Facebook Pages we manage, in Nigeria and across Africa.' }
];

// Layout ported from the portal landing (CreatorsLanding.tsx): headline on the textured blue,
// a panel of facts lifted beside it on large screens and placed under it on small ones.
export default function Hero({ onOpenAuditModal }) {
  return (
    <div className="relative">
      <div className="landing-hero -mt-16 pt-16">
        <div className="wrap pt-8 pb-28 sm:pt-14 sm:pb-32 lg:pb-36">
          <div className="lg:w-[calc(55%-24px)]">
            <h1 className="max-w-[18ch] text-[34px] font-bold leading-[1.08] tracking-tight text-white sm:text-[48px]">
              Real Facebook earnings for African creators
            </h1>
            <p className="mt-4 max-w-[52ch] text-lg text-white">
              We manage creator Pages and their monetization, then pay each creator their share. Every figure on this site comes from our own books.
            </p>
            <div className="mt-8 flex flex-col gap-2 sm:flex-row">
              <button type="button" onClick={onOpenAuditModal} className="btn bg-white text-primary-ink hover:bg-background active:bg-background">
                Get a free Page audit
              </button>
              <a href="#proof" className="btn border border-white text-white hover:bg-white/10">
                See proof of earnings
              </a>
            </div>
            <p className="mt-5 text-[15px] text-white">
              FALCUS MEDIA LTD, CAC RC 7022717, registered in Nigeria since 2023. We never ask for your password.
            </p>
          </div>
        </div>
      </div>

      {/* Below the hero on small screens; lifted beside the headline on large ones. */}
      <div className="-mt-20 sm:-mt-24 lg:absolute lg:inset-x-0 lg:top-[136px] lg:mt-0 lg:pointer-events-none">
        <div className="wrap flex lg:justify-end">
          <section className="panel w-full p-2 lg:w-[calc(45%-24px)] lg:pointer-events-auto" aria-label="Our numbers">
            {HERO_STATS.map((s) => (
              <div key={s.value} className="px-4 py-3.5">
                <p className="tabular text-[28px] font-bold leading-tight text-foreground">{s.value}</p>
                <p className="mt-0.5 text-ink-muted">{s.label}</p>
              </div>
            ))}
            <p className="px-4 pt-1 pb-3 text-sm text-ink-muted">Earnings vary and are never guaranteed.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
