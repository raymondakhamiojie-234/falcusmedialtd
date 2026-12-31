import React, { useState } from 'react';
import { PageHeader } from '../components/ui';
import { 
  Search, 
  Filter, 
  ChevronDown, 
  ChevronUp, 
  AlertCircle, 
  Target, 
  CheckCircle, 
  Award,
  RefreshCw,
  DollarSign,
  TrendingUp,
  Shield,
  Zap,
  Lock,
  MessageCircle,
  Video,
  BarChart3,
  Users,
  ArrowUpRight
} from 'lucide-react';
import { CASE_STUDIES, CATEGORIES } from '../data/caseStudies';
import ProofGallery from '../components/ProofGallery';
import CreatorsSection from '../components/CreatorsSection';

export default function CaseStudiesPage({ onOpenAuditModal }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedId, setExpandedId] = useState(1);

  const iconComponents = {
    RefreshCw,
    DollarSign,
    TrendingUp,
    Shield,
    Award,
    Zap,
    Lock,
    MessageCircle,
    Video,
    CheckCircle,
    BarChart3,
    Users,
    Search,
    Target
  };

  const filteredCases = CASE_STUDIES.filter((study) => {
    const matchesCat = selectedCategory === 'All' || study.category === selectedCategory;
    const matchesSearch = 
      study.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      study.challenge.toLowerCase().includes(searchTerm.toLowerCase()) ||
      study.result.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="">
      
      <PageHeader
      
        title={<>Results & Proof</>}
      
        intro={<>Real figures from Falcus Media Ltd's own records and Meta's earnings dashboard. We removed every case study we could not back with a record.</>}
      
      />

      {/* 2. Stats Summary Strip */}
      <section className="py-10">
        <div className="wrap">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            <div className="p-4 rounded-xl bg-white border border-border shadow-sm">
              <div className="tabular text-[22px] sm:text-[28px] font-bold leading-tight text-foreground">US$261K+</div>
              <div className="text-sm text-ink-muted mt-1">Managed, Jan–Oct 2026</div>
            </div>
            <div className="p-4 rounded-xl bg-white border border-border shadow-sm">
              <div className="tabular text-[22px] sm:text-[28px] font-bold leading-tight text-foreground">US$179.8K+</div>
              <div className="text-sm text-ink-muted mt-1">Paid to Creators, Jan–Oct 2026</div>
            </div>
            <div className="p-4 rounded-xl bg-white border border-border shadow-sm">
              <div className="tabular text-[22px] sm:text-[28px] font-bold leading-tight text-foreground">≈247</div>
              <div className="text-sm text-ink-muted mt-1">Creator Pages Managed</div>
            </div>
            <div className="p-4 rounded-xl bg-white border border-border shadow-sm">
              <div className="tabular text-[22px] sm:text-[28px] font-bold leading-tight text-foreground">US$500K+</div>
              <div className="text-sm text-ink-muted mt-1">Creator Earnings, 2025</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Search, Filter, and Case Studies Accordion List */}
      <section className="py-16 ">
        <div className="wrap">
          
          {/* Controls Bar */}
          <div className="bg-surface border border-border rounded-xl p-4 sm:p-6 mb-12 shadow-sm">
            <div className="flex flex-col md:flex-row gap-4 items-center">
              
              {/* Search */}
              <div className="relative w-full md:w-80 flex-shrink-0">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-muted" size={18} />
                <input
                  type="text"
                  placeholder="Search results..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-border text-sm text-foreground  focus:outline-none focus:border-brand"
                />
              </div>

              {/* Category Pills */}
              <div className="flex items-center gap-2 overflow-x-auto w-full pb-1 sm:pb-0 scrollbar-none">
                <Filter size={16} className="text-ink-muted flex-shrink-0 mr-1" />
                {CATEGORIES.map((cat) => {
                  const isSelected = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                        isSelected
                          ? 'bg-primary text-white shadow-sm'
                          : 'bg-white text-ink-muted hover:text-foreground hover:bg-background border border-border'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

            </div>

            <div className="text-xs text-ink-muted mt-3 pt-3 border-t border-border flex items-center justify-between">
              <span>Showing <strong className="text-primary-ink">{filteredCases.length}</strong> documented results</span>
              {searchTerm && (
                <button 
                  onClick={() => setSearchTerm('')} 
                  className="text-ink-muted hover:text-foreground underline cursor-pointer"
                >
                  Reset search
                </button>
              )}
            </div>
          </div>

          {/* Cases */}
          {filteredCases.length === 0 ? (
            <div className="text-center py-10 sm:py-14 bg-surface border border-border rounded-xl">
              <AlertCircle size={40} className="text-ink-muted mx-auto mb-3" />
              <h3 className="text-lg font-bold text-foreground mb-1">No Results Found</h3>
              <p className="text-sm text-ink-muted">Try adjusting your search criteria or category filter.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredCases.map((study) => {
                const Icon = iconComponents[study.iconName] || Award;
                const isExpanded = expandedId === study.id;

                return (
                  <div
                    key={study.id}
                    className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                      isExpanded
                        ? 'bg-white border-2 border-border shadow-sm'
                        : 'bg-white border border-border hover:border-border shadow-sm'
                    }`}
                  >
                    <button
                      onClick={() => toggleExpand(study.id)}
                      className="w-full p-6 text-left flex items-start justify-between gap-4 cursor-pointer focus:outline-none"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-xl bg-primary text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                          <Icon size={22} />
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-brand-soft text-primary-ink border border-border">
                              Result #{study.id}
                            </span>
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-background text-ink-muted">
                              {study.category}
                            </span>
                          </div>

                        <h3 className="text-lg sm:text-xl font-bold text-foreground mb-1 leading-snug">
                          {study.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-ink-muted line-clamp-1">
                          {study.challenge}
                        </p>
                      </div>
                    </div>

                      <div className="flex-shrink-0 mt-1">
                        {isExpanded ? (
                          <div className="w-8 h-8 rounded-full bg-brand-soft text-primary-ink flex items-center justify-center">
                            <ChevronUp size={18} />
                          </div>
                        ) : (
                          <div className="w-8 h-8 rounded-full bg-background text-ink-muted flex items-center justify-center">
                            <ChevronDown size={18} />
                          </div>
                        )}
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="px-6 pb-6 pt-2 border-t border-border animate-in fade-in duration-200">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                          
                          <div className="p-4 rounded-xl bg-background border border-border">
                            <div className="flex items-center space-x-2 text-foreground text-sm font-semibold mb-2">
                              <AlertCircle size={14} />
                              <span>The Situation</span>
                            </div>
                            <p className="text-sm text-ink-muted leading-relaxed">
                              {study.challenge}
                            </p>
                          </div>

                          <div className="p-4 rounded-xl bg-background border border-border">
                            <div className="flex items-center space-x-2 text-foreground text-sm font-semibold mb-2">
                              <Target size={14} />
                              <span>What We Did</span>
                            </div>
                            <p className="text-sm text-ink-muted leading-relaxed">
                              {study.solution}
                            </p>
                          </div>

                          <div className="p-4 rounded-xl bg-background border border-border">
                            <div className="flex items-center space-x-2 text-foreground text-sm font-semibold mb-2">
                              <CheckCircle size={14} />
                              <span>The Result</span>
                            </div>
                            <p className="text-sm text-ink-muted leading-relaxed mb-3">
                              {study.result}
                            </p>

                            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-border/80 text-center">
                              {Object.entries(study.metrics).map(([k, v], i) => (
                                <div key={i} className="p-1.5 rounded-lg bg-white border border-border/80">
                                  <div className="text-xs text-ink-muted">{k}</div>
                                  <div className="text-xs font-bold text-success truncate">{v}</div>
                                </div>
                              ))}
                            </div>
                          </div>

                        </div>

                        <div className="mt-4 pt-4 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                          <span className="text-ink-muted">
                            Want results like these for your Page?
                          </span>
                          <button
                            onClick={onOpenAuditModal}
                            className="inline-flex items-center space-x-1.5 text-xs font-bold text-primary-ink text-primary-ink transition-colors cursor-pointer"
                          >
                            <span>Get a Free Audit</span>
                            <ArrowUpRight size={14} />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

        </div>
      </section>

      {/* 4. Proof screenshots and creators */}
      <ProofGallery />
      <CreatorsSection />

    </div>
  );
}
