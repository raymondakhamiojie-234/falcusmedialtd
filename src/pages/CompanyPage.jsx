import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Lock, Scale, ArrowUpRight } from 'lucide-react';
import CompanyInfo from '../components/CompanyInfo';
import { COMPANY, CLIENT_PROTECTION } from '../data/companyData';


export default function CompanyPage() {
  return (
    <div className="bg-white text-slate-900">
      <section className="relative py-24 sm:py-28 bg-gradient-to-b from-[#EEF4FF] via-[#F8FAFC] to-white border-b border-slate-100 overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-5">
            <Building2 size={14} />
            <span>COMPANY INFORMATION</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-950 tracking-tight leading-tight mb-6">
            Who We Are, On the Record
          </h1>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed">
            {COMPANY.legalName} is a Nigerian company registered with the Corporate Affairs Commission, RC {COMPANY.rcNumber}. We manage Facebook creator Pages and their monetization, run Meta and Google ad campaigns, and help with account appeals.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F8FAFC]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <CompanyInfo />

          <div id="client-protection" className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200/80 shadow-md">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <Lock size={24} />
              </div>
              <h2 className="text-2xl font-extrabold text-slate-950">Client protection</h2>
            </div>
            <ul className="space-y-3 text-sm text-slate-700 leading-relaxed list-disc pl-5">
              {CLIENT_PROTECTION.map((c) => <li key={c}>{c}</li>)}
            </ul>
            <p className="mt-6 flex items-center gap-2 text-xs text-slate-500">
              <Scale size={14} />
              <span>Full terms: <Link to="/terms" className="text-indigo-600 hover:text-indigo-800 font-semibold">Terms of Service</Link></span>
            </p>
          </div>

          <div className="text-center">
            <Link
              to="/contact"
              className="inline-flex items-center space-x-2 px-8 py-3.5 rounded-full font-bold text-white bg-gradient-to-r from-[#6366FF] to-[#7B35FF] shadow-lg shadow-indigo-600/30 hover:scale-105 transition-all text-sm"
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
