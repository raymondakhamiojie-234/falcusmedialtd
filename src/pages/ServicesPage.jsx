import React, { useState } from 'react';
import { PageHeader } from '../components/ui';
import { Link } from 'react-router-dom';
import { 
  ArrowUpRight, 
  Sparkles, 
  CheckCircle, 
  MessageCircle, 
  TrendingUp, 
  Music,
  Compass, 
  Video, 
  Target, 
  ShieldCheck, 
  Layers, 
  HelpCircle 
} from 'lucide-react';
import { 
  FacebookIcon, 
  InstagramIcon, 
  YoutubeIcon, 
  TikTokIcon, 
  WhatsAppIcon 
} from '../components/SocialIcons';
import { 
  PLATFORM_SERVICES, 
  generateWhatsAppLink, 
  WHATSAPP_NUMBER 
} from '../data/servicesData';
import { TRUST_FAQS, CLIENT_PROTECTION } from '../data/companyData';

export default function ServicesPage({ onOpenAuditModal }) {
  const [selectedPlatform, setSelectedPlatform] = useState('Facebook');
  const [selectedOption, setSelectedOption] = useState(
    PLATFORM_SERVICES['Facebook'].options[0]
  );

  const platformIconMap = {
    YouTube: YoutubeIcon,
    Facebook: FacebookIcon,
    TikTok: TikTokIcon,
    Instagram: InstagramIcon,
    WhatsApp: WhatsAppIcon,
    Promotion: TrendingUp
  };

  const agencyServices = [
    {
      icon: Compass,
      title: "Social Media Strategy & Management",
      desc: "Full-service management across Facebook, Instagram, YouTube, and TikTok. Consistent posting calendars, copywriting, audience engagement, and community growth.",
      features: ["Content Calendar & Curation", "Community Management", "Organic Reach Growth", "Cross-Platform Sync"]
    },
    {
      icon: Target,
      title: "Paid Advertising (Meta & Google)",
      desc: "Meta and Google ad campaigns set up and managed for conversions and lead generation, with clear reporting on what your budget achieved.",
      features: ["Audience Targeting & Retargeting", "Ad Creative & Copywriting", "A/B Testing Frameworks", "Bi-Weekly ROI Reporting"]
    },
    {
      icon: Video,
      title: "Content Strategy & Short-Form Video",
      desc: "High-retention vertical videos, viral hooks, and storytelling structures specifically crafted to capture watch time on Reels, TikTok, and YouTube Shorts.",
      features: ["Viral 3-Second Hook Strategy", "Vertical Video Production", "Thumbnail Optimization", "Monetization Threshold Pacing"]
    },
    {
      icon: Layers,
      title: "Creator Page Monetization Management",
      desc: "We manage Facebook creator Pages and their monetization and pay creators their share, including creators in markets where Facebook monetization isn't available. Jan–Oct 2026: over US$261K managed, over US$179.8K paid out.",
      features: ["Monetization Setup & Monitoring", "Written Revenue Share (creator keeps 75–80% typical)", "Regular Payouts", "Access via Roles You Control"]
    },
    {
      icon: ShieldCheck,
      title: "Account Appeals & Policy Compliance",
      desc: "Help for disabled Pages, demonetization and payout restrictions: we audit the issue, prepare evidence and file appeals through Meta's standard appeal and support channels. Meta decides the outcome; we never guarantee it.",
      features: ["Policy & Enforcement Audit", "Evidence Preparation", "Appeals via Meta's Standard Channels", "Milestone-Based, Written Fees"]
    },
    {
      icon: TrendingUp,
      title: "Influencer Campaign Management",
      desc: "Influencer partnerships connecting brands with content creators to grow reach, trust and sales.",
      features: ["Creator Vetting & Matching", "Campaign Contract Management", "Deliverable Tracking", "Sales Attribution Analytics"]
    }
  ];

  const processSteps = [
    { step: "01", title: "Diagnostic Audit", desc: "We analyze your page status, past strikes, ad metrics, or content bottlenecks." },
    { step: "02", title: "Tailored Strategy", desc: "We develop a custom action plan and transparent pricing for your specific goals." },
    { step: "03", title: "Execution", desc: "Our team runs campaigns or files appeals through Meta's standard appeal and support channels." },
    { step: "04", title: "Compounding Growth", desc: "Continuous monitoring, reporting, and optimization to ensure sustained profit." }
  ];

  const faqs = [
    ...TRUST_FAQS,
    {
      q: "How long does an appeal take?",
      a: "It depends on Meta. Some appeals are answered in days, others take weeks, and some are refused. We tell you honestly what we see in the audit before you pay for recovery work."
    },
    {
      q: "How does the WhatsApp service request work?",
      a: "When you pick a platform and service and click 'Request on WhatsApp', a pre-filled message opens to our support line (+234 903 525 0086). No sign-up needed."
    }
  ];

  const handleLaunchWhatsApp = () => {
    const link = generateWhatsAppLink(selectedPlatform, selectedOption);
    window.open(link, '_blank');
  };

  return (
    <div className="">
      
      <PageHeader
      
        title={<>Services, and how we work</>}
      
        intro={<>Facebook creator Page monetization management, Meta and Google ads, content strategy, and honest help with account appeals.</>}
      
      />

      {/* 2. Interactive Instant WhatsApp Service Dispatch (Core Feature) */}
      <section className="py-10 sm:py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          
          <div className="rounded-xl p-8 sm:p-12 bg-white border border-border shadow-sm">
            
            <div className="text-center max-w-2xl mx-auto mb-8">
              
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                Order a Service or Request Pricing
              </h2>
              <p className="text-sm text-ink-muted">
                Pick your platform and what you need. Your inquiry opens in WhatsApp, pre-filled for our support line. No sign-up needed.
              </p>
            </div>

            {/* Platform Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
              {Object.keys(PLATFORM_SERVICES).map((pKey) => {
                const Icon = platformIconMap[pKey] || Sparkles;
                const isSelected = selectedPlatform === pKey;

                return (
                  <button
                    key={pKey}
                    onClick={() => {
                      setSelectedPlatform(pKey);
                      setSelectedOption(PLATFORM_SERVICES[pKey].options[0]);
                    }}
                    className={`flex items-center space-x-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-primary text-white shadow-sm scale-105'
                        : 'bg-background text-ink-muted hover:text-foreground hover:bg-secondary-hover border border-border'
                    }`}
                  >
                    <Icon size={16} />
                    <span>{pKey}</span>
                  </button>
                );
              })}
            </div>

            {/* Dropdown & Submit */}
            <div className="max-w-xl mx-auto bg-surface border border-border rounded-xl p-6 sm:p-8">
              <label htmlFor="field-1" className="field-label">
                Select {selectedPlatform} Service
              </label>

              <select id="field-1"
                value={selectedOption}
                onChange={(e) => setSelectedOption(e.target.value)}
                className="field cursor-pointer mb-6"
              >
                {PLATFORM_SERVICES[selectedPlatform].options.map((opt, i) => (
                  <option key={i} value={opt} className="">
                    {opt}
                  </option>
                ))}
              </select>

              <button
                onClick={handleLaunchWhatsApp}
                data-lead="whatsapp"
                className="w-full flex items-center justify-center space-x-2 py-4 px-6 rounded-xl font-bold text-white bg-primary shadow-sm transition-all cursor-pointer text-sm sm:text-base"
              >
                <MessageCircle size={20} />
                <span>Request Service on WhatsApp (+234 903 525 0086)</span>
                <ArrowUpRight size={18} />
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* 3. 6 Core Agency Solutions Detailed Cards */}
      <section className="py-12 sm:py-16 ">
        <div className="wrap">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
              What each service includes
            </h2>
            <p className="text-sm sm:text-base text-ink-muted">
              We focus on what matters: creator earnings, conversions and revenue.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {agencyServices.map((svc, i) => {
              const Icon = svc.icon;
              return (
                <div 
                  key={i}
                  className="p-8 rounded-xl bg-surface border border-border border-border hover:bg-white transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-sm"
                >
                  <div>
                    <div className="w-14 h-14 rounded-xl bg-brand-soft text-primary-ink flex items-center justify-center mb-6 border border-border">
                      <Icon size={26} />
                    </div>

                    <h3 className="text-xl font-bold text-foreground mb-3 leading-snug">
                      {svc.title}
                    </h3>

                    <p className="text-sm text-ink-muted leading-relaxed mb-6">
                      {svc.desc}
                    </p>

                    <div className="space-y-2 pt-4 border-t border-border">
                      {svc.features.map((feat, idx) => (
                        <div key={idx} className="flex items-center space-x-2 text-xs text-ink-muted">
                          <CheckCircle size={13} className="text-success flex-shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 mt-6 border-t border-border">
                    <button
                      onClick={onOpenAuditModal}
                      className="inline-flex items-center space-x-1.5 text-xs font-bold text-primary-ink text-primary-ink transition-colors cursor-pointer"
                    >
                      <span>Inquire About This Service</span>
                      <ArrowUpRight size={15} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* 4. Our 4-Step Working Process */}
      <section className="py-10 sm:py-14">
        <div className="wrap">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-foreground mt-2">How a project runs</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((item, i) => (
              <div key={i} className="p-6 rounded-xl bg-white border border-border shadow-sm relative">
                <div className="text-2xl font-bold text-ink-muted mb-3">{item.step}</div>
                <h3 className="text-lg font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-xs text-ink-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. FAQs */}
      <section id="faq" className="scroll-mt-20 py-10 sm:py-14 ">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          
          <div className="text-center mb-12">
            
            <h2 className="text-3xl font-bold text-foreground">Frequently asked questions</h2>
          </div>

          <div id="client-protection" className="mb-8 p-6 rounded-xl bg-success-soft border border-border">
            <h3 className="text-base font-bold text-foreground mb-3">Client protection</h3>
            <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-ink-muted leading-relaxed">
              {CLIENT_PROTECTION.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </div>

          <div className="space-y-4">
            {faqs.map((f, i) => (
              <div key={i} className="p-6 rounded-xl bg-surface border border-border">
                <h3 className="text-base font-bold text-foreground mb-2">{f.q}</h3>
                <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
