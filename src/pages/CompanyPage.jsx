import React from 'react';
import { PageHeader } from '../components/ui';
import { Link } from 'react-router-dom';
import { Building2, Lock, Scale, ArrowUpRight } from 'lucide-react';
import CompanyInfo from '../components/CompanyInfo';
import { COMPANY, CLIENT_PROTECTION } from '../data/companyData';


export default function CompanyPage() {
  return (
    <div className="">
      <PageHeader
        title={<>Who We Are, On the Record</>}
        intro={<>{COMPANY.legalName} is a Nigerian company registered with the Corporate Affairs Commission, RC {COMPANY.rcNumber}. We manage Facebook creator Pages and their monetization, run Meta and Google ad campaigns, and help with account appeals.</>}
      />

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
          <CompanyInfo />

          <div id="client-protection" className="p-8 sm:p-10 rounded-xl bg-white border border-border shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-success-soft text-success flex items-center justify-center">
                <Lock size={24} />
              </div>
              <h2 className="text-2xl font-bold text-foreground">Client protection</h2>
            </div>
            <ul className="space-y-3 text-sm text-ink-muted leading-relaxed list-disc pl-5">
              {CLIENT_PROTECTION.map((c) => <li key={c}>{c}</li>)}
            </ul>
            <p className="mt-6 flex items-center gap-2 text-xs text-ink-muted">
              <Scale size={14} />
              <span>Full terms: <Link to="/terms" className="text-primary-ink text-primary-ink font-semibold">Terms of Service</Link></span>
            </p>
          </div>

          <div className="text-center">
            <Link
              to="/contact"
              className="inline-flex items-center space-x-2 px-8 py-3.5 rounded-full font-bold text-white bg-primary shadow-sm transition-all text-sm"
            >
              <span>Contact Us</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
