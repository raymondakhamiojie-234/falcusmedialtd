import React from 'react';
import { RESULTS, RESULTS_FOOTNOTE, PROOF_GALLERY, PROOF_SUMMARY, PROOF_NOTE } from '../data/companyData';
import { Section, SectionTitle } from './ui';

function ProofTile({ item, big = false }) {
  return (
    <figure className={`panel overflow-hidden ${big ? 'col-span-2 flex flex-col lg:row-span-2' : ''}`}>
      <a href={item.src} className={big ? 'flex flex-1 bg-[#0A0A0A]' : 'block'} target="_blank" rel="noreferrer" aria-label={`Open full-size screenshot: ${item.caption}`}>
        <img
          src={item.src}
          srcSet={`${item.src.replace('.webp', '-400.webp')} 400w, ${item.src} 800w`}
          sizes={big ? '(min-width: 1024px) 740px, 100vw' : '(min-width: 1024px) 360px, 50vw'}
          alt={`Meta Business Suite earnings screenshot. ${item.caption}`}
          loading="lazy"
          decoding="async"
          width="800"
          height="800"
          className={`aspect-square w-full bg-[#0A0A0A] object-contain ${big ? 'lg:aspect-auto lg:h-full' : ''}`}
        />
      </a>
      <figcaption className={`flex gap-x-3 px-3 py-2.5 sm:px-4 sm:py-3 ${big ? 'items-baseline justify-between' : 'flex-col sm:flex-row sm:items-baseline sm:justify-between'}`}>
        <span className="font-semibold text-foreground">{item.label}</span>
        <span className="tabular font-semibold text-foreground">{item.amount}</span>
      </figcaption>
    </figure>
  );
}

// Headline results (optional) and the 2026 proof-of-earnings screenshots.
// Page names and profile photos are hidden in every screenshot for the creators' privacy.
export default function ProofGallery({ showStats = false }) {
  const [first, second, third, ...rest] = PROOF_GALLERY;
  return (
    <Section id="proof">
      {showStats && (
        <div className="mb-12">
          <SectionTitle title="Our numbers" intro="We manage Facebook creator Pages and pay creators their share. These figures come from our own books." />
          <div className="panel divide-y divide-border">
            {RESULTS.map((r) => (
              <div key={r.label} className="grid gap-1 px-5 py-4 sm:grid-cols-[180px_1fr] sm:gap-6">
                <p className="tabular text-[26px] font-bold leading-tight text-foreground">{r.value}</p>
                <div>
                  <p className="font-semibold text-foreground">{r.label}</p>
                  <p className="text-ink-muted">{r.detail}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-sm text-ink-muted">{RESULTS_FOOTNOTE}</p>
        </div>
      )}

      <SectionTitle title="Proof of earnings, 2026" intro={PROOF_SUMMARY} />

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        <ProofTile item={first} big />
        <ProofTile item={second} />
        <ProofTile item={third} />
        {rest.map((item) => <ProofTile key={item.src} item={item} />)}
        <div className="panel col-span-2 flex flex-col justify-center p-5 lg:col-span-1">
          <h3 className="text-[17px] font-semibold text-foreground">Why the names are hidden</h3>
          <p className="mt-1 text-ink-muted">{PROOF_NOTE}</p>
          <p className="mt-2 text-ink-muted">Each amount covers 1 January to 12 December 2026. Tap a screenshot to see it full size.</p>
        </div>
      </div>
    </Section>
  );
}
