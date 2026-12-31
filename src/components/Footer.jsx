import React from 'react';
import { Link } from 'react-router-dom';
import { WHATSAPP_NUMBER, SUPPORT_EMAIL } from '../data/servicesData';
import { COMPANY } from '../data/companyData';
import { FacebookIcon, TikTokIcon, WhatsAppIcon } from './SocialIcons';
import { Logo } from './Navbar';

export default function Footer({ onOpenAuditModal }) {
  const year = new Date().getFullYear();
  const waHref = `https://wa.me/${WHATSAPP_NUMBER.replace(/[^0-9]/g, '')}`;

  const socials = [
    { href: COMPANY.facebookPage, label: 'Falcus Media Ltd on Facebook', Icon: FacebookIcon },
    { href: 'https://www.tiktok.com/@falcusmedialtd', label: 'Falcus Media Ltd on TikTok', Icon: TikTokIcon },
    { href: waHref, label: 'Chat with Falcus Media Ltd on WhatsApp', Icon: WhatsAppIcon }
  ];

  const cols = [
    { title: 'Company', links: [['/about', 'About us'], ['/case-studies', 'Results and proof'], ['/company', 'Company information'], ['/blog', 'Guides'], ['/contact', 'Contact']] },
    { title: 'Services', links: [['/services', 'Page monetization'], ['/services', 'Content and video'], ['/services', 'Meta and Google ads'], ['/services', 'Account appeals'], ['/services#faq', 'FAQ']] }
  ];

  return (
    <footer>
      {/* Closing call to action, a plain panel on the page ground */}
      <div className="wrap pb-10 sm:pb-14">
        <div className="panel flex flex-col gap-5 p-5 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-[24px] font-bold leading-tight text-foreground sm:text-[30px]">Get an honest look at your Page</h2>
            <p className="mt-2 text-ink-muted sm:text-lg">A free audit, and a straight answer on what we can and can’t do for you.</p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <button type="button" onClick={onOpenAuditModal} className="btn-primary">Get a free Page audit</button>
            <a href={waHref} target="_blank" rel="noreferrer" className="btn-secondary">
              <WhatsAppIcon size={18} /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-border bg-surface">
        <div className="wrap grid grid-cols-1 gap-8 py-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex min-h-[44px] items-center" aria-label="Falcus Media Ltd, home">
              <Logo className="ring-border" />
            </Link>
            <p className="mt-3 max-w-md text-ink-muted">
              Facebook creator Page management and monetization, Meta and Google ads, and account appeal support for creators and businesses across Africa. A Meta-verified business (verification completed December 2026), operating since 2023.
            </p>
            <p className="mt-3 text-ink-muted">
              <a href={`mailto:${SUPPORT_EMAIL}`} className="inline-flex min-h-[44px] items-center text-foreground underline-offset-4 hover:underline">{SUPPORT_EMAIL}</a>
              <br />
              <a href={`tel:${WHATSAPP_NUMBER}`} className="inline-flex min-h-[44px] items-center text-foreground underline-offset-4 hover:underline">{COMPANY.whatsappDisplay}, calls and WhatsApp</a>
            </p>
            <div className="mt-2 flex items-center gap-2">
              {socials.map(({ href, label, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="flex h-11 w-11 items-center justify-center rounded-lg bg-secondary text-foreground hover:bg-secondary-hover">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {cols.map((c) => (
            <nav key={c.title} className="lg:col-span-2" aria-label={c.title}>
              <h2 className="font-semibold text-foreground">{c.title}</h2>
              <ul className="mt-2">
                {c.links.map(([to, label]) => (
                  <li key={label}>
                    <Link to={to} className="inline-flex min-h-[40px] items-center text-ink-muted underline-offset-2 hover:text-foreground hover:underline">{label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="sm:col-span-2 lg:col-span-3">
            <h2 className="font-semibold text-foreground">Registration</h2>
            <div className="mt-2 space-y-1.5 text-sm text-ink-muted">
              <p className="font-semibold text-foreground">{COMPANY.legalName}, RC {COMPANY.rcNumber}</p>
              <p>Registered with the Corporate Affairs Commission (CAC), Nigeria. Incorporated {COMPANY.incorporated} under CAMA 2020.</p>
              <p>Registered office: {COMPANY.registeredOffice}.</p>
              <p className="flex flex-wrap gap-x-4">
                <a href={COMPANY.cacSearchUrl} target="_blank" rel="noreferrer" className="link inline-flex min-h-[44px] items-center">Verify on CAC</a>
                <Link to="/company" className="link inline-flex min-h-[44px] items-center">Company details</Link>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-border">
          <div className="wrap flex flex-col gap-2 py-4 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between">
            <span>© {year} FALCUS MEDIA LTD (RC 7022717). Earnings vary and are never guaranteed.</span>
            <nav className="flex items-center gap-6" aria-label="Legal">
              <Link to="/privacy" className="inline-flex min-h-[44px] items-center underline-offset-2 hover:text-foreground hover:underline">Privacy</Link>
              <Link to="/terms" className="inline-flex min-h-[44px] items-center underline-offset-2 hover:text-foreground hover:underline">Terms</Link>
              <Link to="/contact" className="inline-flex min-h-[44px] items-center underline-offset-2 hover:text-foreground hover:underline">Support</Link>
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
