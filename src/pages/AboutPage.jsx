import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Target, 
  Eye, 
  Heart, 
  Shield, 
  TrendingUp, 
  Lightbulb, 
  Award, 
  CheckCircle2, 
  ArrowUpRight 
} from 'lucide-react';
import CompanyInfo from '../components/CompanyInfo';

export default function AboutPage({ onOpenAuditModal }) {
  const coreValues = [
    {
      icon: Heart,
      title: "Integrity",
      description: "We operate with total transparency. We never recommend vanity tactics that risk accounts or waste client capital."
    },
    {
      icon: TrendingUp,
      title: "Performance",
      description: "Focused on outcomes we can measure and show: creator earnings, payouts, leads and sales."
    },
    {
      icon: Shield,
      title: "Transparency",
      description: "Creators see their earnings in Meta's own dashboard, and we publish our real results with proof."
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "We stay ahead of Meta, YouTube, and TikTok policy shifts so our creators remain safe and ahead of the curve."
    }
  ];

  const pillars = [
    {
      title: "Protection, not punishment",
      desc: "Helping creators stay within platform rules, and filing evidence-based appeals through Meta's standard channels when something goes wrong. Outcomes are decided by Meta."
    },
    {
      title: "Monetization, not guesswork",
      desc: "Managing creator Page monetization and paying creators their share, including creators in markets where Facebook monetization isn't available."
    },
    {
      title: "Systems, not luck",
      desc: "Replacing random viral hopes with consistent content plans, retention-focused hooks and clear reporting."
    }
  ];

  const industries = [
    { name: "Content Creators & Influencers", desc: "Page monetization management, appeal support, brand partnership kits." },
    { name: "E-Commerce & Retail", desc: "Meta & Google conversion campaigns and catalog ads." },
    { name: "Beauty & Fashion", desc: "Visual storytelling, viral TikTok hooks, and influencer seeding." },
    { name: "Real Estate & Property", desc: "Lead generation campaigns on Meta and Google." },
    { name: "Education & Coaching", desc: "Course sales, community building, and webinar lead generation." },
    { name: "SMEs & Startups", desc: "Sustainable omnichannel social media management and brand positioning." }
  ];

  return (
    <div className="bg-white text-slate-900">
      
      {/* 1. Page Header Banner */}
      <section className="relative py-24 sm:py-32 bg-gradient-to-b from-[#EEF4FF] via-[#F8FAFC] to-white border-b border-slate-100 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-5">
            <Award size={14} />
            <span>GROWTH PARTNER FOR AFRICA'S CREATOR ECONOMY</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-950 tracking-tight leading-tight mb-6">
            About <span className="bg-gradient-to-r from-[#6366FF] to-[#A855F7] bg-clip-text text-transparent">Falcus Media Ltd</span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            FALCUS MEDIA LTD is a Nigerian company (CAC RC 7022717, incorporated 20 June 2023) that manages Facebook creator Pages and their monetization, runs Meta and Google ads, and helps with account appeals. We are a Meta-verified business (business verification completed December 2026).
          </p>
        </div>
      </section>

      {/* 2. Visual Story & Background */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">OUR ORIGIN & PURPOSE</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 leading-snug">
                Built to Turn Talent into Sustainable Digital Wealth
              </h2>
              <p className="text-slate-600 leading-relaxed">
                Falcus Media Ltd was set up to solve a real problem in the African creator economy: talented creators getting millions of views but earning little, often because Facebook monetization isn't available where they live, or because of restrictions they don't know how to handle. Our founders worked in creator monetization before incorporating the company in 2023.
              </p>
              <p className="text-slate-600 leading-relaxed">
                From January to October 2026 we managed <strong>over US$261,000</strong> in Facebook creator earnings for about 247 client Pages and paid out <strong>over US$179,800</strong> to creators. In 2025 we managed <strong>over US$500,000</strong> in creator earnings, and more than 10 creator Pages earned over US$10,000 a month.
              </p>

              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-center">
                  <div className="text-2xl font-black text-indigo-600">US$261K+</div>
                  <div className="text-[11px] text-slate-500 uppercase font-bold mt-1">Managed, Jan–Oct 2026</div>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-center">
                  <div className="text-2xl font-black text-emerald-600">2023</div>
                  <div className="text-[11px] text-slate-500 uppercase font-bold mt-1">Operating Since</div>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-center">
                  <div className="text-2xl font-black text-pink-600">≈247</div>
                  <div className="text-[11px] text-slate-500 uppercase font-bold mt-1">Pages Managed</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-slate-200/90 shadow-xl bg-white p-2">
                <img
                  src="/proof/laff-nation-2026.webp"
                  alt="Meta Business Suite earnings screenshot: Laff Nation, approx. US$31.6K earned Jan 1 to Dec 12, 2026"
                  className="w-full h-auto rounded-2xl"
                />
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 3. Mission, Vision, and Core Values */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
            
            {/* Mission */}
            <div className="p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-6">
                <Target size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-950 mb-3">Our Mission</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                To help African creators and businesses grow sustainably through ethical, data-backed digital marketing strategies that deliver real, measurable revenue.
              </p>
            </div>

            {/* Vision */}
            <div className="p-8 rounded-3xl bg-white border border-slate-200/80 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center mb-6">
                <Eye size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-950 mb-3">Our Vision</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                To be the most trusted partner for African creators who want to earn from their content, wherever they live.
              </p>
            </div>

            {/* Credibility */}
            <div className="p-8 rounded-3xl bg-gradient-to-br from-[#6366FF] to-[#7B35FF] text-white shadow-xl">
              <div className="w-12 h-12 rounded-2xl bg-white/20 text-white flex items-center justify-center mb-6">
                <Shield size={24} />
              </div>
              <h3 className="text-xl font-bold mb-3">Verified & Registered</h3>
              <p className="text-sm text-white/90 leading-relaxed">
                CAC-registered (RC 7022717) and a Meta-verified business (business verification completed December 2026). We are not listed as an official Meta Business Partner and we never claim special access inside Meta.
              </p>
            </div>

          </div>

          {/* Core Values 4-Grid */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-slate-950">Our Core Operating Values</h2>
            <p className="text-sm text-slate-500 mt-2">The principles that govern every client campaign and partnership</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {coreValues.map((v, i) => {
              const Icon = v.icon;
              return (
                <div key={i} className="p-6 rounded-2xl bg-white border border-slate-200/80 hover:border-indigo-300 shadow-sm transition-all">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
                    <Icon size={20} />
                  </div>
                  <h4 className="text-lg font-bold text-slate-950 mb-2">{v.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{v.description}</p>
                </div>
              );
            })}
          </div>

          {/* The 3 Pillars */}
          <div className="p-8 sm:p-12 rounded-3xl bg-white border border-slate-200/80 shadow-md">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950 mb-2">
                The Falcus Philosophy
              </h3>
              <p className="text-xs sm:text-sm text-slate-500">
                How we work with every creator and client
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {pillars.map((pil, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-slate-200/60">
                  <div className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-2">Pillar 0{idx + 1}</div>
                  <h4 className="text-lg font-bold text-slate-950 mb-2">{pil.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{pil.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 4. Industries We Serve */}
      <section className="py-20 bg-white border-t border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl font-extrabold text-slate-950 mb-2">Industries We Accelerate</h2>
            <p className="text-sm text-slate-500">Tailored digital campaigns across high-growth verticals</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((item, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-slate-200/80 hover:bg-white hover:border-indigo-300 shadow-sm transition-all">
                <div className="flex items-center space-x-2 text-indigo-600 font-bold text-base mb-2">
                  <CheckCircle2 size={16} />
                  <span>{item.name}</span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4b. Company information */}
      <section className="py-20 bg-[#F8FAFC] border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <CompanyInfo />
        </div>
      </section>

      {/* 5. Bottom Page Action */}
      <section className="py-16 bg-[#F8FAFC] text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-extrabold text-slate-950 mb-4">
            Want to Work with Falcus Media Ltd?
          </h2>
          <p className="text-sm text-slate-600 max-w-xl mx-auto mb-8">
            Whether you need Page monetization management, help with an appeal, or an ongoing marketing team, talk to us.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenAuditModal}
              className="px-8 py-3.5 rounded-full font-bold text-white bg-gradient-to-r from-[#6366FF] to-[#7B35FF] shadow-lg shadow-indigo-600/30 hover:scale-105 transition-all text-sm cursor-pointer"
            >
              Book Free Growth Audit
            </button>
            <Link
              to="/contact"
              className="px-8 py-3.5 rounded-full font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-200 shadow-sm transition-all text-sm cursor-pointer"
            >
              Contact Our Team
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}
