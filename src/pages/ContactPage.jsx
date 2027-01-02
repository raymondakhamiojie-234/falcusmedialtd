import React, { useState } from 'react';
import { PageHeader } from '../components/ui';
import { 
  MessageCircle, 
  Phone, 
  Mail, 
  Send, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  ArrowUpRight, 
  ShieldCheck,
  HelpCircle
} from 'lucide-react';
import { WHATSAPP_NUMBER, SUPPORT_EMAIL } from '../data/servicesData';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    pageLink: '',
    serviceInterest: 'Account Suspension & Restriction Appeal',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // No backend: hand the message to the visitor's email app, addressed to our support inbox.
    const body = [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      formData.phone ? `Phone/WhatsApp: ${formData.phone}` : null,
      formData.pageLink ? `Page link: ${formData.pageLink}` : null,
      `Service: ${formData.serviceInterest}`,
      '',
      formData.message
    ].filter((l) => l !== null).join('\n');
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`Website enquiry: ${formData.serviceInterest}`)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello Falcus Media! I am reaching out from your website contact page to discuss digital marketing and creator growth services.`
    );
    window.open(`https://wa.me/${WHATSAPP_NUMBER.replace(/[^0-9]/g, '')}?text=${text}`, '_blank');
  };

  const handleCall = () => {
    window.location.href = `tel:${WHATSAPP_NUMBER}`;
  };

  const handleEmail = () => {
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=Inquiry from Falcus Media Contact Page`;
  };

  return (
    <div className="">
      
      <PageHeader
      
        title={<>Contact us</>}
      
        intro={<>Questions about Page monetization, ads or an account restriction? Get in touch. We never ask for your password.</>}
      
      />

      {/* 2. Three Direct Contact Cards */}
      <section className="py-10 sm:py-14">
        <div className="wrap">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* WhatsApp */}
            <div className="p-8 rounded-xl bg-white border border-border transition-all duration-300 shadow-sm hover:shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-xl bg-primary text-white flex items-center justify-center mb-6 shadow-sm">
                  <MessageCircle size={28} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">WhatsApp Live Chat</h3>
                <p className="text-sm text-ink-muted mb-4">
                  Chat with our team on WhatsApp during our working hours.
                </p>
                <div className="text-foreground font-bold text-base mb-6">
                  {WHATSAPP_NUMBER}
                </div>
              </div>

              <button
                onClick={handleWhatsApp}
                data-lead="whatsapp"
                className="w-full flex items-center justify-center space-x-2 py-3.5 px-5 rounded-xl font-bold text-white bg-primary hover:bg-primary-hover transition-all text-sm cursor-pointer shadow-sm"
              >
                <span>Start WhatsApp Chat</span>
                <ArrowUpRight size={16} />
              </button>
            </div>

            {/* Direct Phone Call */}
            <div className="p-8 rounded-xl bg-white border border-border transition-all duration-300 shadow-sm hover:shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-xl bg-primary text-white flex items-center justify-center mb-6 shadow-sm">
                  <Phone size={28} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Direct Phone Call</h3>
                <p className="text-sm text-ink-muted mb-4">
                  Call our team about Page management, ads or brand campaigns.
                </p>
                <div className="text-primary-ink font-bold text-base mb-6">
                  {WHATSAPP_NUMBER}
                </div>
              </div>

              <button
                onClick={handleCall}
                data-lead="phone"
                className="w-full flex items-center justify-center space-x-2 py-3.5 px-5 rounded-xl font-bold text-white bg-primary transition-all text-sm cursor-pointer shadow-sm"
              >
                <span>Call Us Now</span>
                <ArrowUpRight size={16} />
              </button>
            </div>

            {/* Email Support */}
            <div className="p-8 rounded-xl bg-white border border-border transition-all duration-300 shadow-sm hover:shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-xl bg-primary text-white flex items-center justify-center mb-6 shadow-sm">
                  <Mail size={28} />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">Email Inquiry</h3>
                <p className="text-sm text-ink-muted mb-4">
                  Send us full case documents, screenshots, or agency RFP briefs. We reply on working days.
                </p>
                <div className="text-primary-ink font-bold text-sm mb-6 truncate">
                  {SUPPORT_EMAIL}
                </div>
              </div>

              <button
                onClick={handleEmail}
                data-lead="email"
                className="w-full flex items-center justify-center space-x-2 py-3.5 px-5 rounded-xl font-bold text-white bg-primary hover:bg-primary-hover transition-all text-sm cursor-pointer shadow-sm shadow-rose-600/30"
              >
                <span>Send Email</span>
                <ArrowUpRight size={16} />
              </button>
            </div>

          </div>

        </div>
      </section>

      {/* 3. Inquiry Form & Agency Details */}
      <section className="py-10 sm:py-14 ">
        <div className="wrap">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Form */}
            <div className="lg:col-span-8 rounded-xl bg-surface border border-border p-8 sm:p-12 shadow-sm">
              
              <div className="mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                  Send Us a Direct Message
                </h2>
                <p className="text-sm text-ink-muted">
                  Fill in the form and we’ll open your email app with the message ready to send to our support inbox. No account needed.
                </p>
              </div>

              {submitted ? (
                <div className="p-8 rounded-xl bg-success-soft border border-border text-center animate-in zoom-in-95 duration-200">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-success flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 size={36} />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">Your message is ready to send</h3>
                  <p className="text-sm text-ink-muted max-w-md mx-auto mb-6">
                    Thank you, <strong className="text-foreground">{formData.name}</strong>. Your email app should have opened with the message addressed to {SUPPORT_EMAIL}. Press send there and we’ll reply to <strong className="text-foreground">{formData.email}</strong>. If nothing opened, message us on WhatsApp instead.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl bg-secondary text-foreground font-semibold text-xs hover:bg-secondary-hover cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="field-1" className="field-label">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input id="field-1"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Adeola Johnson"
                        className="field"
                      />
                    </div>

                    <div>
                      <label htmlFor="field-2" className="field-label">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input id="field-2"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. adeola@example.com"
                        className="field"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="field-3" className="field-label">
                        Phone / WhatsApp
                      </label>
                      <input id="field-3"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g. +234 800 000 0000"
                        className="field"
                      />
                    </div>

                    <div>
                      <label htmlFor="field-4" className="field-label">
                        Channel / Page Link
                      </label>
                      <input id="field-4"
                        type="text"
                        value={formData.pageLink}
                        onChange={(e) => setFormData({ ...formData, pageLink: e.target.value })}
                        placeholder="e.g. facebook.com/mypage or @handle"
                        className="field"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="field-5" className="field-label">
                      Primary Service Needed
                    </label>
                    <select id="field-5"
                      value={formData.serviceInterest}
                      onChange={(e) => setFormData({ ...formData, serviceInterest: e.target.value })}
                      className="field cursor-pointer"
                    >
                      <option value="Account Suspension & Restriction Appeal">Account Suspension & Restriction Appeal</option>
                      <option value="Demonetization & Payout Issues">Demonetization & Payout Issues</option>
                      <option value="Social Media Strategy & Monetization">Social Media Strategy & Monetization</option>
                      <option value="Paid Ads Management (Meta & Google)">Paid Ads Management (Meta & Google)</option>
                      <option value="Short-Form Video & Content Creation">Short-Form Video & Content Creation</option>
                      <option value="Creator Page Monetization Management">Creator Page Monetization Management</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="field-6" className="field-label">
                      Message / Issue Overview <span className="text-red-500">*</span>
                    </label>
                    <textarea id="field-6"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Please describe your page challenge, revenue goals, or timeline..."
                      className="field"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 rounded-xl font-bold text-white bg-primary shadow-sm active: transition-all cursor-pointer flex items-center justify-center space-x-2 text-base disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Transmitting Inquiry...</span>
                    ) : (
                      <>
                        <span>Submit Inquiry to Agency Team</span>
                        <Send size={18} />
                      </>
                    )}
                  </button>

                  <div className="flex items-center justify-center space-x-2 text-xs text-ink-muted pt-1">
                    <ShieldCheck size={14} className="text-success" />
                    <span>Confidential. No account sign-up needed.</span>
                  </div>

                </form>
              )}

            </div>

            {/* Sidebar Details */}
            <div className="lg:col-span-4 space-y-6">
              
              <div className="p-6 rounded-xl bg-surface border border-border shadow-sm space-y-4">
                <div className="flex items-center space-x-3 text-primary-ink font-bold text-sm">
                  <Clock size={18} />
                  <span>Operating Schedule</span>
                </div>
                <div className="text-xs text-ink-muted space-y-1 leading-relaxed">
                  <div><strong>Monday – Friday:</strong> 8:00 AM – 7:00 PM (WAT)</div>
                  <div><strong>Saturday:</strong> 9:00 AM – 4:00 PM (WAT)</div>
                  <div><strong>WhatsApp:</strong> messages outside these hours are answered the next working day</div>
                </div>
              </div>

              <div className="p-6 rounded-xl bg-surface border border-border shadow-sm space-y-4">
                <div className="flex items-center space-x-3 text-success font-bold text-sm">
                  <MapPin size={18} />
                  <span>Registered Office & Coverage</span>
                </div>
                <p className="text-xs text-ink-muted leading-relaxed">
                  FALCUS MEDIA LTD (CAC RC 7022717), 2 Ekezue Street, Off Eziokpor Road, Obiaruku, Ukwuani LGA, Delta State, Nigeria. We work with creators in Nigeria and other African countries, remotely.
                </p>
              </div>

              <div className="p-6 rounded-xl bg-primary text-white shadow-sm">
                <h4 className="font-bold text-base mb-1">Page or Account Restricted?</h4>
                <p className="text-xs text-white/90 leading-relaxed mb-4">
                  Appeal windows are limited, so don't wait. We'll audit the issue and tell you honestly what an appeal can and can't do. Outcomes are decided by Meta.
                </p>
                <button
                  onClick={handleWhatsApp}
                data-lead="whatsapp"
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-primary-ink bg-white hover:bg-background transition-all cursor-pointer shadow"
                >
                  Ask About an Appeal on WhatsApp
                </button>
              </div>

            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
