import React from 'react';
import { ArrowUpRight, Users, MessageCircle } from 'lucide-react';
import { FacebookIcon } from './SocialIcons';
import { CREATOR_PAGES, CREATOR_STORIES, COMPANY } from '../data/companyData';

// Replaces the old testimonials block: real public Pages, no invented quotes.
export default function CreatorsSection() {
  const waLink = `https://wa.me/${COMPANY.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent("Hello Falcus Media, I'd like to speak with one of your creators.")}`;

  return (
    <section id="creators" className="relative py-24 bg-[#F8FAFC] border-t border-b border-slate-100 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-4">
            <Users size={13} />
            <span>REAL CREATORS • PUBLIC PAGES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-950 tracking-tight mb-4">
            Creators We Work With
          </h2>
          <p className="text-base sm:text-lg text-slate-600">
            These are real, public Facebook Pages. Visit them and see their work for yourself.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {CREATOR_PAGES.map((p) => (
            <a
              key={p.url}
              href={p.url}
              target="_blank"
              rel="noreferrer"
              className="group p-6 rounded-3xl bg-white border border-slate-200/80 hover:border-indigo-300 shadow-sm hover:shadow-md transition-all flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#1877F2] text-white flex items-center justify-center">
                  <FacebookIcon size={24} />
                </div>
                <div>
                  <div className="text-lg font-bold text-slate-950 group-hover:text-indigo-600">{p.name}</div>
                  <div className="text-xs text-slate-500">{p.platform}</div>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 text-sm font-bold text-indigo-600">
                Visit Page <ArrowUpRight size={16} />
              </span>
            </a>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          {CREATOR_STORIES.map((s) => (
            <div key={s.title} className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-sm">
              <h3 className="text-base font-bold text-slate-950 mb-2">{s.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{s.text}</p>
            </div>
          ))}
        </div>

        <div className="max-w-2xl mx-auto text-center p-6 rounded-2xl bg-white border border-emerald-200">
          <p className="text-sm sm:text-base text-slate-700 font-medium mb-4">
            Want to talk to one of our creators? Ask us and we'll connect you.
          </p>
          <a
            href={waLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-md transition-all"
          >
            <MessageCircle size={16} />
            <span>Ask on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
