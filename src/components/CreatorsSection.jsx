import React from 'react';
import { WhatsAppIcon } from './SocialIcons';
import { CREATOR_STORIES, COMPANY } from '../data/companyData';
import { Section, RowsPanel } from './ui';

// Creator stories without names or links, and an offer to connect visitors with a creator.
export default function CreatorsSection() {
  const waLink = `https://wa.me/${COMPANY.whatsapp.replace(/[^0-9]/g, '')}?text=${encodeURIComponent("Hello Falcus Media, I'd like to speak with one of your creators.")}`;

  return (
    <Section id="creators">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
        <div>
          <h2 className="text-[24px] font-bold leading-tight text-foreground sm:text-[30px]">Creators we work with</h2>
          <p className="mt-2 text-ink-muted sm:text-lg">
            We keep our creators' names private. If you want to hear it from one of them before you sign anything, ask and we'll put you in touch.
          </p>
          <a href={waLink} target="_blank" rel="noreferrer" className="btn-secondary mt-5">
            <WhatsAppIcon size={18} />
            Ask to speak with a creator
          </a>
        </div>
        <RowsPanel rows={CREATOR_STORIES.map((s) => ({ title: s.title, body: s.text }))} label="Creator stories" />
      </div>
    </Section>
  );
}
