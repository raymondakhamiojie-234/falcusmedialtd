import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, ArrowLeft } from 'lucide-react';

export default function PrivacyPage() {
  return (
    <div className="bg-white text-slate-900 min-h-screen py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <Link to="/" className="inline-flex items-center space-x-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 mb-8">
          <ArrowLeft size={16} />
          <span>Back to Home</span>
        </Link>

        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Shield size={24} />
          </div>
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950">Privacy Policy</h1>
            <p className="text-xs text-slate-500">FALCUS MEDIA LTD (CAC RC 7022717) • Last Updated: December 2026</p>
          </div>
        </div>

        <div className="mt-8 space-y-8 text-sm text-slate-600 leading-relaxed border-t border-slate-200/80 pt-8">
          
          <section>
            <h2 className="text-lg font-bold text-slate-950 mb-2">1. Scope of This Privacy Policy</h2>
            <p>
              Falcus Media Ltd ("Falcus Media," "we," "our," or "us") is committed to protecting the privacy, security, and integrity of personal data collected from users of our website, applications, platforms, products, and growth services. This Privacy Policy outlines our data collection standards and measures.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-950 mb-2">2. Information We Collect</h2>
            <p className="mb-2">
              We collect information that you voluntarily submit through our contact forms, audit requests, or direct WhatsApp inquiries. This may include:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-600">
              <li>Contact details: Full Name, Email Address, Phone Number, WhatsApp Number.</li>
              <li>Account identifiers: Social Media Handles, Page URLs, and Platform Account Types.</li>
              <li>Inquiry contents: Descriptions of account strikes, monetization objectives, or ad goals.</li>
            </ul>
            <p className="mt-2 text-indigo-700 font-medium">
              Note: We do not require visitors to create passwords, user accounts, or store credit card credentials on this website.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-950 mb-2">3. How We Use Your Information</h2>
            <p>
              Your data is utilized strictly to provide digital marketing audits, execute client-requested platform services, communicate campaign updates, and respond to inquiries. We do not sell or monetize client data.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-950 mb-2">4. Access to Your Meta Assets</h2>
            <p>
              Falcus Media Ltd is a Meta-verified business (business verification completed December 2026); we are not listed as an official Meta Business Partner. We never ask for your personal password. When we manage a Page for you, access is only through Meta Business portfolio roles that you control and can remove at any time, and we use that access only for the work you asked us to do.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-950 mb-2">5. Data Retention & Deletion</h2>
            <p>
              We retain consultation records only as long as necessary to complete your requested services or maintain compliance records. You can request complete deletion of your contact data at any time by emailing <span className="text-slate-900 font-semibold">support@falcusmedia.com</span>.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-950 mb-2">6. MUTAL WhatsApp Service</h2>
            <p className="mb-2">
              MUTAL is a WhatsApp service run by Falcus Media Ltd that connects renters with landlords and house owners.
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-600">
              <li><span className="text-slate-900 font-semibold">What we collect:</span> your WhatsApp number and profile name, the messages you send MUTAL, property details (location, rent, rooms, description) and photos and videos landlords send, the location pin a landlord shares for a house, and search and inspection requests from renters.</li>
              <li><span className="text-slate-900 font-semibold">Location pin:</span> landlords share the house's location pin on WhatsApp so we can check the house is where the listing says it is. We use it only to verify and show the listing's location, and we never track your location after you share it.</li>
              <li><span className="text-slate-900 font-semibold">Utility bill (optional):</span> a landlord may send a photo of a utility bill to get a Verified badge. OpenAI reads the bill only to check that its address matches the listing. We keep the result (verified or not), not the bill photo itself.</li>
              <li><span className="text-slate-900 font-semibold">How we use it:</span> to publish listings, match renters to houses, pass inspection requests between renters and owners, check that listing photos show a real property, verify listing locations, and keep the service safe.</li>
              <li><span className="text-slate-900 font-semibold">Who processes it:</span> messages are delivered through Meta's WhatsApp Business Platform. Data is stored with Supabase (database hosting), and OpenAI processes message text, photos and optional utility bills so MUTAL can understand requests. We do not sell your data or use it for advertising.</li>
              <li><span className="text-slate-900 font-semibold">Sharing:</span> when a renter asks to inspect a listing, the owner receives the request and the renter's WhatsApp number so they can arrange a time.</li>
              <li><span className="text-slate-900 font-semibold">Retention and deletion:</span> we keep listings and chats while your listing or search is active, then delete or anonymise them. To have your MUTAL data erased, email <span className="text-slate-900 font-semibold">support@falcusmedia.com</span> from your email or message +234 903 525 0086 on WhatsApp, and we will erase it within 30 days.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-slate-950 mb-2">7. Contact Information</h2>
            <p>
              For questions regarding this policy, please reach out to our legal and data protection desk at <span className="text-slate-900 font-semibold">support@falcusmedia.com</span> or via our official WhatsApp line <span className="text-slate-900 font-semibold">+234 903 525 0086</span>.
            </p>
          </section>

        </div>

      </div>
    </div>
  );
}
