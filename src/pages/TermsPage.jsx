import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, ArrowLeft } from 'lucide-react';

export default function TermsPage() {
  return (
    <div className="bg-white text-slate-900 min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Link to="/" className="inline-flex items-center space-x-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 mb-8">
          <ArrowLeft size={16} />
          <span>Back to Home</span>
        </Link>

        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <FileText size={24} />
          </div>
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950">Terms of Service</h1>
            <p className="text-xs text-slate-500">FALCUS MEDIA LTD (CAC RC 7022717) • Last Updated: December 2026</p>
          </div>
        </div>

        <div className="mt-8 space-y-8 text-sm text-slate-600 leading-relaxed border-t border-slate-200/80 pt-8">
          
          <section>
            <h2 className="text-lg font-bold text-slate-950 mb-2">1. Acceptance of Terms</h2>
            <p>
              By accessing the Falcus Media Ltd website, using our services, or initiating service requests via our official WhatsApp channels, you acknowledge that you have read, understood, and agreed to these Terms of Service.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-950 mb-2">2. Who We Are</h2>
            <p>
              These terms are between you and FALCUS MEDIA LTD, a company registered with the Corporate Affairs Commission (CAC), Nigeria, RC 7022717, incorporated on 20 June 2023 under CAMA 2020, with its registered office at 2 Ekezue Street, Off Eziokpor Road, Obiaruku, Ukwuani LGA, Delta State, Nigeria.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-950 mb-2">3. Scope of Services</h2>
            <p>
              Falcus Media Ltd provides Facebook creator Page monetization management, social media content strategy, Meta and Google ad campaign management, influencer campaign management, and account appeal and policy compliance support. We work within the rules of the platforms we use (Meta, YouTube, TikTok, Google). We do not sell social media accounts, followers, views, watch hours or verification badges. Falcus Media Ltd is a Meta-verified business; we are not listed as an official Meta Business Partner and we have no special access to Meta's internal teams.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-950 mb-2">4. Account Access and Passwords</h2>
            <p>
              We never ask for your personal password. Where we need access to a Page or ad account, access is only through Meta Business portfolio roles that you control and can remove at any time.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-950 mb-2">5. No Guaranteed Outcomes</h2>
            <p>
              For appeals and account recovery, we audit the issue, prepare evidence and file appeals through Meta's standard appeal and support channels (or the equivalent channels of other platforms). Outcomes are decided by the platform. We do not and cannot guarantee that an account, Page, monetization or payout will be restored, or that any creator will earn a particular amount.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-950 mb-2">6. Fees and Refunds</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Fees for recovery work are milestone-based and set out in a written agreement before work starts.</li>
              <li>If we cannot start work, you get a full refund.</li>
              <li>Recovery fees for work already submitted are non-refundable only if the signed agreement says so.</li>
              <li>Revenue shares for creator Page management are agreed in writing.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-950 mb-2">7. Ethical Guidelines & Prohibited Content</h2>
            <p>
              We do not accept projects involving hate speech, intellectual property violations, deceptive financial schemes, or content that violates statutory regulations. Falcus Media reserves the right to decline or terminate services for any entity engaged in abusive practices.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-950 mb-2">8. No Website Accounts</h2>
            <p>
              Visitors and clients do not create user accounts or passwords on this website. Project communication is through our official channels: WhatsApp +234 903 525 0086 and @falcusmedia.com email addresses.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-950 mb-2">9. MUTAL WhatsApp Service</h2>
            <p>
              MUTAL only connects renters with landlords and house owners. Falcus Media Ltd is not a party to any tenancy, does not own or inspect the listed properties, and is not responsible for payments or agreements between users. Landlords must only list properties they are allowed to rent out, with true details and real photos. We may remove any listing or block any user at any time.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-950 mb-2">10. Contact and Inquiries</h2>
            <p>
              Questions regarding these Terms of Service should be directed to <span className="text-slate-900 font-semibold">support@falcusmedia.com</span>.
            </p>
          </section>

        </div>

      </div>
    </div>
  );
}
