import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowUpRight, 
  TrendingUp, 
  Users, 
  DollarSign, 
  ShieldCheck, 
  CheckCircle,
  Play,
  Sparkles,
  Award
} from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/servicesData';

export default function Hero({ onOpenAuditModal }) {
  const [activeSlide, setActiveSlide] = useState(0);

  const heroPillars = [
    {
      badge: "FACEBOOK CREATOR MONETIZATION",
      subtitle: "We manage Facebook creator Pages and pay creators their share. Jan–Oct 2026: over US$261,000 in creator earnings managed and over US$179,800 paid out to creators.",
      cta: "Get Started Now"
    },
    {
      badge: "ACCOUNT APPEALS, DONE HONESTLY",
      subtitle: "Restricted, demonetized or disabled? We audit the issue, prepare evidence and file appeals through Meta's standard appeal and support channels. Meta decides the outcome; we never guarantee it.",
      cta: "Audit My Account"
    },
    {
      badge: "CREATORS ACROSS AFRICA",
      subtitle: "Creators in markets where Facebook monetization isn't available, such as Cameroon, Zambia and Zimbabwe, earn through our Nigeria-based Page management and typically keep 75–80%.",
      cta: "Talk to Our Team"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroPillars.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [heroPillars.length]);

  const current = heroPillars[activeSlide];

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#EEF4FF] via-[#F8FAFC] to-white pt-12 pb-24 md:pt-16 md:pb-32">
      
      {/* Ambient background glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-tr from-[#6366FF]/15 via-[#7B35FF]/10 to-transparent blur-3xl pointer-events-none rounded-full" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -left-32 w-80 h-80 bg-purple-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* Subtle grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Partner Badges */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white border border-slate-200/80 shadow-sm backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-semibold text-slate-800 tracking-wide uppercase">
              {current.badge}
            </span>
          </div>

          <div className="hidden sm:inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-medium">
            <Award size={14} className="text-indigo-600" />
            <span>Meta-verified business · CAC RC 7022717</span>
          </div>
        </div>

        {/* Hero Title & Subtitle */}
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-950 tracking-tight leading-[1.12] mb-6">
            Real Facebook Earnings for{' '}
            <span className="bg-gradient-to-r from-[#6366FF] via-[#7B35FF] to-[#D946EF] bg-clip-text text-transparent">
              African Creators
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 font-normal leading-relaxed max-w-3xl mx-auto mb-10">
            {current.subtitle}
          </p>

          {/* Dual Pill CTA Buttons (Inspired by uploaded reference mockup) */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button
              onClick={onOpenAuditModal}
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 py-4 rounded-full text-base font-bold text-white bg-gradient-to-r from-[#6366FF] to-[#7B35FF] hover:from-[#5255F3] hover:to-[#6E28E4] shadow-xl shadow-indigo-600/25 hover:shadow-indigo-600/40 hover:scale-[1.02] active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <span>{current.cta}</span>
              <ArrowUpRight size={18} />
            </button>

            <Link
              to="/services"
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 py-4 rounded-full text-base font-semibold text-slate-900 bg-white hover:bg-slate-50 border border-slate-200 shadow-sm hover:scale-[1.02] active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <span>Explore Services</span>
              <ArrowUpRight size={18} />
            </Link>
          </div>

          {/* Interactive Slide Pills */}
          <div className="flex items-center justify-center space-x-2 mb-12">
            {heroPillars.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveSlide(index)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  activeSlide === index
                    ? 'w-10 bg-gradient-to-r from-[#6366FF] to-[#8B5CF6]'
                    : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Central Visual Composition with Floating UI Cards & Social Badges */}
        {/* Exactly inspired by the uploaded mockup composition */}
        <div className="relative max-w-5xl mx-auto pt-6 pb-4">
          
          {/* Main Backdrop Card for Person & Laptop */}
          <div className="relative mx-auto rounded-3xl overflow-hidden border border-slate-200/90 bg-white p-2 sm:p-4 shadow-2xl shadow-indigo-100/70">
            
            <div className="relative rounded-2xl overflow-hidden bg-slate-900 aspect-[16/10] sm:aspect-[16/9] flex items-center justify-center">
              
              {/* Real proof: Meta Business Suite earnings screenshot */}
              <img
                src="/proof/laff-nation-2026.webp"
                alt="Meta Business Suite earnings screenshot: Laff Nation, approx. US$31.6K earned Jan 1 to Dec 12, 2026"
                className="w-full h-full object-contain object-center bg-[#0A0A0A]"
              />

              {/* Gradient lighting mask over the photo */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent pointer-events-none" />

              {/* Caption */}
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 text-left max-w-lg z-20">
                <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-500/90 text-white text-xs font-semibold mb-2 shadow-sm">
                  <CheckCircle size={13} />
                  <span>Real proof, shared with the creator's permission</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-100 drop-shadow-md">
                  Laff Nation, a Page we manage: approx. US$31.6K earned Jan 1 – Dec 12, 2026 (Meta Business Suite).
                </p>
              </div>

            </div>
          </div>

          {/* Floating Social Icons (matching the circular floating badge concept in uploaded image) */}
          
          {/* Facebook Badge */}
          <div className="absolute -top-3 left-4 sm:left-12 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#1877F2] p-2.5 flex items-center justify-center shadow-lg shadow-blue-500/30 animate-float-slow z-30">
            <svg className="w-full h-full fill-white" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </div>

          {/* Instagram Badge */}
          <div className="absolute top-1/4 -right-2 sm:-right-6 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-tr from-[#FD1D1D] via-[#E1306C] to-[#C13584] p-2.5 flex items-center justify-center shadow-lg shadow-pink-500/30 animate-float-reverse z-30">
            <svg className="w-full h-full fill-white" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </div>

          {/* YouTube Badge */}
          <div className="absolute -bottom-4 right-12 sm:right-24 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#FF0000] p-3 flex items-center justify-center shadow-lg shadow-red-500/30 animate-float-slow z-30">
            <svg className="w-full h-full fill-white" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
          </div>

          {/* TikTok Badge */}
          <div className="absolute top-1/2 -left-2 sm:-left-6 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-black p-3 flex items-center justify-center shadow-lg shadow-slate-400/30 animate-float-reverse z-30">
            <span className="text-white font-black text-lg">d</span>
          </div>

          {/* WhatsApp Badge */}
          <div className="absolute -bottom-2 left-16 sm:left-32 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#25D366] p-3 flex items-center justify-center shadow-lg shadow-emerald-500/30 animate-float-slow z-30">
            <svg className="w-full h-full fill-white" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
            </svg>
          </div>

          {/* Floating Metric Card 1: creator earnings managed */}
          <div className="hidden md:block absolute -top-6 right-8 lg:right-16 bg-white/95 border border-slate-200/90 rounded-2xl p-4 shadow-xl backdrop-blur-xl animate-float-slow z-30 w-56">
            <div className="text-xs text-slate-500 mb-1">Creator earnings managed</div>
            <div className="text-2xl font-extrabold text-slate-900">US$261K+</div>
            <div className="text-[11px] text-slate-500">Jan–Oct 2026, from our books</div>
          </div>

          {/* Floating Metric Card 2: Pages managed */}
          <div className="hidden md:block absolute -top-8 left-8 lg:left-14 bg-white/95 border border-slate-200/90 rounded-2xl p-4 shadow-xl backdrop-blur-xl animate-float-reverse z-30 w-52">
            <div className="text-xs text-slate-500 mb-1">Creator Pages managed</div>
            <div className="text-2xl font-extrabold text-slate-900">≈247</div>
            <div className="text-[11px] text-slate-500">Nigeria & other African countries</div>
          </div>

          {/* Floating Metric Card 3: Petermic1 */}
          <div className="hidden lg:block absolute -bottom-8 right-6 bg-white/95 border border-slate-200/90 rounded-2xl p-4 shadow-xl backdrop-blur-xl animate-float-reverse z-30 w-64">
            <div className="text-xs text-slate-500 mb-1">Creator milestone</div>
            <div className="text-lg font-extrabold text-slate-900">First US$10,000</div>
            <p className="text-[11px] text-slate-600 mt-1">
              Petermic1, a comedian from Cameroon, earned his first US$10K on Facebook working with us.
            </p>
          </div>

        </div>

      </div>

      {/* Stats Counter Strip */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-10 border-t border-slate-200/80">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
            <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-1">US$261K+</div>
            <div className="text-xs sm:text-sm text-slate-500 font-medium">Creator earnings managed, Jan–Oct 2026</div>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
            <div className="text-3xl sm:text-4xl font-extrabold text-emerald-600 mb-1">US$179.8K+</div>
            <div className="text-xs sm:text-sm text-slate-500 font-medium">Paid out to creators, Jan–Oct 2026</div>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
            <div className="text-3xl sm:text-4xl font-extrabold text-indigo-600 mb-1">≈247</div>
            <div className="text-xs sm:text-sm text-slate-500 font-medium">Creator Facebook Pages managed</div>
          </div>
          <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm">
            <div className="text-3xl sm:text-4xl font-extrabold text-pink-600 mb-1">Since 2023</div>
            <div className="text-xs sm:text-sm text-slate-500 font-medium">CAC-registered, RC 7022717</div>
          </div>
        </div>
        <p className="text-[11px] text-slate-400 text-center mt-4">Figures from Falcus Media Ltd's own records. <a href="#proof" className="underline hover:text-slate-600">See proof of earnings</a>. Earnings vary and are not guaranteed.</p>
      </div>

    </section>
  );
}
