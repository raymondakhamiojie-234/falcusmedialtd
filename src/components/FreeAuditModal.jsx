import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { WhatsAppIcon } from './SocialIcons';
import { WHATSAPP_NUMBER, SUPPORT_EMAIL } from '../data/servicesData';

// Free audit request. The site has no backend, so the form doesn't pretend to submit:
// it opens WhatsApp with the details filled in, and the person sends it themselves.
export default function FreeAuditModal({ isOpen, onClose }) {
  const [name, setName] = useState('');
  const [platform, setPlatform] = useState('Facebook');
  const [profileUrl, setProfileUrl] = useState('');
  const [issue, setIssue] = useState('');
  const firstField = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    firstField.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = [
      'Hello Falcus Media, I would like a free Page audit.',
      `Name: ${name}`,
      `Platform: ${platform}`,
      `Page link: ${profileUrl}`,
      issue ? `What I need help with: ${issue}` : null
    ].filter(Boolean).join('\n');
    window.open(`https://wa.me/${WHATSAPP_NUMBER.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[80] flex items-end justify-center bg-[#1C1E21]/50 sm:items-center sm:p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="audit-title"
        className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-xl bg-surface p-5 shadow-xl sm:rounded-xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id="audit-title" className="text-[22px] font-bold leading-tight text-foreground">Get a free Page audit</h2>
          <button type="button" onClick={onClose} className="-mr-2 -mt-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-foreground hover:bg-subtle" aria-label="Close">
            <X size={22} />
          </button>
        </div>
        <p className="mt-1 text-ink-muted">
          We look at your Page’s monetization eligibility, policy standing and what’s holding it back, then tell you honestly what we can and can’t do. No account needed, and we never ask for your password.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="audit-name" className="field-label">Your name</label>
            <input id="audit-name" ref={firstField} type="text" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} className="field" />
          </div>
          <div>
            <label htmlFor="audit-platform" className="field-label">Platform</label>
            <select id="audit-platform" value={platform} onChange={(e) => setPlatform(e.target.value)} className="field">
              <option>Facebook</option>
              <option>Instagram</option>
              <option>YouTube</option>
              <option>TikTok</option>
              <option>Website or ads</option>
            </select>
          </div>
          <div>
            <label htmlFor="audit-url" className="field-label">Page link or handle</label>
            <input id="audit-url" type="text" required inputMode="url" autoCapitalize="none" spellCheck={false} placeholder="facebook.com/yourpage" value={profileUrl} onChange={(e) => setProfileUrl(e.target.value)} className="field" />
          </div>
          <div>
            <label htmlFor="audit-issue" className="field-label">What do you need help with? (optional)</label>
            <textarea id="audit-issue" rows={3} value={issue} onChange={(e) => setIssue(e.target.value)} className="field" />
          </div>
          <button type="submit" className="btn-primary w-full">
            <WhatsAppIcon size={18} /> Send request on WhatsApp
          </button>
          <p className="text-sm text-ink-muted">
            This opens WhatsApp with your details filled in. Prefer email? Write to <a href={`mailto:${SUPPORT_EMAIL}`} className="link">{SUPPORT_EMAIL}</a>.
          </p>
        </form>
      </div>
    </div>
  );
}
