import React from 'react';
import { Building2, ExternalLink, ShieldCheck } from 'lucide-react';
import { COMPANY } from '../data/companyData';

// "Company information" block: verifiable registration facts.
export default function CompanyInfo({ id = "company-information" }) {
  const rows = [
    ["Registered name", COMPANY.legalName],
    ["Registry", COMPANY.registry],
    ["RC number", `RC ${COMPANY.rcNumber}`],
    ["Incorporated", `${COMPANY.incorporated}, under ${COMPANY.law}`],
    ["Registered office", COMPANY.registeredOffice],
    ["Directors", COMPANY.directors.map((d) => `${d.name} (${d.role})`).join(", ")],
    ["Tax", COMPANY.taxNote],
    ["Meta status", COMPANY.metaStatus],
    ["Email", COMPANY.email],
    ["WhatsApp", COMPANY.whatsappDisplay]
  ];

  return (
    <div id={id} className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200/80 shadow-md">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
          <Building2 size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-extrabold text-slate-950">Company information</h2>
          <p className="text-xs text-slate-500">Facts you can check for yourself</p>
        </div>
      </div>

      <dl className="divide-y divide-slate-100">
        {rows.map(([k, v]) => (
          <div key={k} className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-4">
            <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">{k}</dt>
            <dd className="sm:col-span-2 text-sm text-slate-800">
              {k === "RC number" ? (
                <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="font-semibold">{v}</span>
                  <a href={COMPANY.cacSearchUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-indigo-600 hover:text-indigo-800 font-semibold text-xs">
                    Verify us on CAC <ExternalLink size={12} />
                  </a>
                </span>
              ) : k === "Email" ? (
                <a href={`mailto:${v}`} className="text-indigo-600 hover:text-indigo-800">{v}</a>
              ) : v}
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-6 flex items-start gap-2 text-xs text-slate-500">
        <ShieldCheck size={14} className="text-emerald-600 flex-shrink-0 mt-0.5" />
        <span>{COMPANY.metaPartnerNote} We have been operating since 2023.</span>
      </p>
    </div>
  );
}
