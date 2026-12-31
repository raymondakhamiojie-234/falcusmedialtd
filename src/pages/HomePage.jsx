import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Award, CheckCircle, Shield, TrendingUp, DollarSign, Star, ChevronRight } from 'lucide-react';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import ServicesSection from '../components/ServicesSection';
import WhyChooseUs from '../components/WhyChooseUs';
import ProofGallery from '../components/ProofGallery';
import CreatorsSection from '../components/CreatorsSection';
import { CASE_STUDIES } from '../data/caseStudies';
import { BLOG_POSTS } from '../data/blogData';

export default function HomePage({ onOpenAuditModal }) {
  const featuredCases = CASE_STUDIES.slice(0, 4);
  const featuredPosts = BLOG_POSTS.slice(0, 3);

  const problems = [
    {
      title: "Low Organic Reach & Algorithmic Penalties",
      desc: "Changes in platform algorithms suppress video distribution and leave creator profiles stagnant despite high-effort content."
    },
    {
      title: "Ad Spend with Zero Measurable Returns",
      desc: "Boosting posts without audience retargeting funnels or data tracking leads to high bounce rates and burned marketing budgets."
    },
    {
      title: "Demonetization & Permanent Payout Holds",
      desc: "Sudden policy violations, connected entity strikes, or unverified IDs lock away thousands of dollars in creator earnings."
    },
    {
      title: "No Monetization Where You Live",
      desc: "Facebook monetization isn't available to creators in some countries, such as Cameroon, Zambia and Zimbabwe, so great content earns nothing."
    }
  ];

  return (
    <div className="bg-white">
      
      {/* 1. High-Impact Concept Hero */}
      <Hero 
        onOpenAuditModal={onOpenAuditModal}
      />

      {/* 1b. Proven results (headline figures) */}
      <ProofGallery />

      {/* 2. The Problem We Solve (Key section from live Falcus site) */}
      <section className="py-20 bg-[#F8FAFC] border-t border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center mb-16">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-bold uppercase tracking-wider mb-4">
              <span>THE CHALLENGES WE ELIMINATE</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight mb-4">
              Common Bottlenecks Stopping Brands & Creators
            </h2>
            <p className="text-base text-slate-600">
              Most creators and businesses hit the same roadblocks. We help with clear plans that stay within platform rules, and we are honest about what no one can promise.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {problems.map((p, i) => (
              <div 
                key={i} 
                className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200/80 hover:border-red-300 shadow-sm transition-all duration-200 flex items-start space-x-4"
              >
                <div className="w-8 h-8 rounded-full bg-red-50 text-red-600 flex items-center justify-center flex-shrink-0 mt-1 font-bold text-sm border border-red-200">
                  ✕
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{p.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. About Section Teaser (Matching reference mockup) */}
      <AboutSection 
        onOpenAuditModal={onOpenAuditModal}
      />

      {/* 4. Services 9-Card Visual Checkerboard */}
      <ServicesSection 
        onOpenAuditModal={onOpenAuditModal}
      />

      {/* 5. Why Choose Us (verifiable credentials) */}
      <WhyChooseUs onOpenAuditModal={onOpenAuditModal} />

      {/* 6. Featured Case Studies Snapshot */}
      <section className="py-24 bg-white border-t border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div>
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-purple-50 border border-purple-100 text-purple-700 text-xs font-bold uppercase tracking-wider mb-3">
                <Award size={14} />
                <span>REAL RESULTS • FROM OUR BOOKS</span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-950 tracking-tight">
                Documented Creator Results
              </h2>
              <p className="text-base text-slate-600 mt-2">
                Real figures from our own records. No invented case studies.
              </p>
            </div>

            <Link
              to="/case-studies"
              className="inline-flex items-center space-x-2 px-6 py-3 rounded-full text-sm font-bold text-white bg-gradient-to-r from-[#6366FF] to-[#7B35FF] hover:from-[#5457EE] hover:to-[#6E2BE6] shadow-lg shadow-indigo-600/30 transition-all cursor-pointer self-start md:self-auto"
            >
              <span>See All Results</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredCases.map((study) => (
              <div 
                key={study.id}
                className="p-6 rounded-3xl bg-slate-50 border border-slate-200/80 hover:border-indigo-300 hover:bg-white shadow-sm transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-indigo-50 text-indigo-700 uppercase">
                      {study.category}
                    </span>
                    <span className="text-xs text-slate-400 font-mono">Result #{study.id}</span>
                  </div>

                  <h3 className="text-base font-bold text-slate-950 mb-2 leading-snug line-clamp-2">
                    {study.title}
                  </h3>

                  <p className="text-xs text-slate-600 line-clamp-3 mb-6">
                    {study.result}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between">
                  <div className="text-[11px] text-emerald-700 font-bold">
                    {Object.values(study.metrics)[0]}
                  </div>

                  <Link 
                    to="/case-studies"
                    className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center space-x-1"
                  >
                    <span>Details</span>
                    <ChevronRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. Creators we work with (no invented testimonials) */}
      <CreatorsSection />

      {/* 8. Knowledge Hub Teaser */}
      <section className="py-20 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-2">
                INSIGHTS & GUIDES
              </div>
              <h2 className="text-3xl font-extrabold text-slate-950">Latest from Our Knowledge Hub</h2>
            </div>

            <Link
              to="/blog"
              className="inline-flex items-center space-x-1 text-sm font-bold text-indigo-600 hover:text-indigo-800"
            >
              <span>View All Articles</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredPosts.map((post) => (
              <div 
                key={post.id}
                className="rounded-2xl overflow-hidden bg-white border border-slate-200/80 hover:border-indigo-300 shadow-sm transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="h-44 overflow-hidden bg-slate-100">
                    <img src={post.image} alt={post.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-6">
                    <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">{post.category}</span>
                    <h3 className="text-base font-bold text-slate-950 mt-1 mb-2 line-clamp-2">{post.title}</h3>
                    <p className="text-xs text-slate-600 line-clamp-2">{post.excerpt}</p>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <Link 
                    to="/blog"
                    className="text-xs font-bold text-indigo-600 hover:text-indigo-800 flex items-center space-x-1"
                  >
                    <span>Read Article</span>
                    <ArrowUpRight size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}
