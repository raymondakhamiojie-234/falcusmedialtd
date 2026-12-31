import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { WhatsAppIcon } from './SocialIcons';
import { WHATSAPP_NUMBER } from '../data/servicesData';

export const NAV_LINKS = [
  { path: '/about', label: 'About' },
  { path: '/services', label: 'Services' },
  { path: '/case-studies', label: 'Results' },
  { path: '/blog', label: 'Blog' },
  { path: '/contact', label: 'Contact' }
];

// The real Falcus mark in a white tile, as on the portal header. No typed wordmark.
export function Logo({ className = '' }) {
  return (
    <span className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-surface ring-2 ring-white ${className}`}>
      <img src="/logo-mark.webp" alt="" width="26" height="14" className="h-[14px] w-[26px]" />
    </span>
  );
}

// Header structure ported from the portal landing: max-w-6xl, px-4 sm:px-6, h-16,
// logo left, a few links and one button right. It sits on the blue hero and turns
// into a white bar once the page scrolls.
export default function Navbar({ onOpenAuditModal }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => { setOpen(false); }, [location.pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const waHref = `https://wa.me/${WHATSAPP_NUMBER.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hello Falcus Media, I would like to ask about your services.')}`;
  const onBlue = !scrolled;

  return (
    <header className={`sticky top-0 z-50 transition-colors duration-150 ${onBlue ? 'bg-transparent' : 'border-b border-border bg-surface shadow-sm'}`}>
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link to="/" className="flex min-h-[44px] items-center rounded-lg" aria-label="Falcus Media Ltd, home">
          <Logo />
        </Link>

        <nav className="flex items-center gap-2 sm:gap-6" aria-label="Main">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.path}
              to={l.path}
              className={({ isActive }) =>
                `hidden min-h-[44px] items-center rounded text-[15px] font-semibold underline-offset-4 hover:underline lg:inline-flex ${onBlue ? 'text-white' : 'text-foreground'} ${isActive ? 'underline' : ''}`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={onOpenAuditModal}
            className={onBlue ? 'btn bg-white text-foreground hover:bg-background active:bg-background' : 'btn-primary'}
          >
            Free audit
          </button>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-lg lg:hidden ${onBlue ? 'text-white hover:bg-white/10' : 'text-foreground hover:bg-subtle'}`}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <Menu size={24} />
          </button>
        </nav>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-0 z-[60] flex flex-col bg-surface lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="wrap flex h-16 w-full items-center justify-between border-b border-border">
            <Link to="/" className="flex min-h-[44px] items-center" aria-label="Falcus Media Ltd, home">
              <Logo className="ring-border" />
            </Link>
            <button type="button" onClick={() => setOpen(false)} className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-foreground hover:bg-subtle" aria-label="Close menu">
              <X size={24} />
            </button>
          </div>
          <nav className="wrap w-full flex-1 overflow-y-auto py-3" aria-label="Mobile">
            {[{ path: '/', label: 'Home' }, ...NAV_LINKS, { path: '/company', label: 'Company information' }].map((l) => (
              <NavLink
                key={l.path}
                to={l.path}
                end={l.path === '/'}
                className={({ isActive }) =>
                  `flex min-h-[52px] items-center rounded-lg px-3 text-lg font-semibold ${isActive ? 'bg-brand-soft text-primary-ink' : 'text-foreground hover:bg-subtle'}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div className="wrap w-full space-y-2 border-t border-border py-4">
            <button type="button" onClick={() => { setOpen(false); onOpenAuditModal(); }} className="btn-primary w-full">
              Get a free audit
            </button>
            <a href={waHref} target="_blank" rel="noreferrer" className="btn-secondary w-full">
              <WhatsAppIcon size={18} />
              WhatsApp +234 903 525 0086
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
