import React from 'react';
import { BadgeCheck, Info } from 'lucide-react';
import { RESULTS, RESULTS_FOOTNOTE, PROOF_GALLERY, PROOF_SUMMARY, PROOF_NOTE } from '../data/companyData';

// "Proven results" figures plus the "Proof of earnings (2026)" screenshot gallery.
export default function ProofGallery({ showStats = true }) {
  return (
    <section id="proof" className="relative py-24 bg-white border-t border-b border-slate-100 overflow-hidden">
      <div className="absolute top-1/3 -left-32 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {showStats && (
          <>
            <div className="max-w-3xl mx-auto text-center mb-12">
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-4">
                <BadgeCheck size={14} />
                <span>PROVEN RESULTS • FROM OUR BOOKS</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-950 tracking-tight mb-4">
                Real Money Earned by Real Creators
              </h2>
              <p className="text-base sm:text-lg text-slate-600">
                We manage Facebook creator Pages and pay creators their share. These are our actual numbers.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
              {RESULTS.map((r) => (
                <div key={r.label} className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 shadow-sm">
                  <div className="text-3xl sm:text-4xl font-extrabold text-slate-950 mb-1">{r.value}</div>
                  <div className="text-sm font-bold text-indigo-700 mb-2">{r.label}</div>
                  <p className="text-xs text-slate-600 leading-relaxed">{r.detail}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500 text-center max-w-3xl mx-auto mb-20">{RESULTS_FOOTNOTE}</p>
          </>
        )}

        <div className="max-w-3xl mx-auto text-center mb-10">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 mb-3">
            Proof of earnings (2026)
          </h3>
          <p className="text-sm sm:text-base text-slate-600">{PROOF_SUMMARY}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROOF_GALLERY.map((item) => (
            <figure key={item.src} className="rounded-2xl overflow-hidden bg-slate-950 border border-slate-200 shadow-md">
              <a href={item.src} target="_blank" rel="noreferrer" aria-label={`Open full-size proof for ${item.page}`}>
                <img
                  src={item.src}
                  alt={`Meta Business Suite earnings screenshot for ${item.caption}`}
                  loading="lazy"
                  width="1200"
                  height="1200"
                  className="w-full h-auto"
                />
              </a>
              <figcaption className="px-4 py-3 bg-white text-xs sm:text-sm text-slate-700 font-medium border-t border-slate-200">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <p className="mt-6 flex items-start justify-center gap-2 text-xs text-slate-500 text-center max-w-3xl mx-auto">
          <Info size={14} className="flex-shrink-0 mt-0.5" />
          <span>{PROOF_NOTE}</span>
        </p>
      </div>
    </section>
  );
}
