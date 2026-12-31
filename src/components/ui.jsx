import React from 'react';

// Shared layout pieces, so every page uses the portal's container (max-w-6xl, px-4 sm:px-6),
// the same vertical rhythm and the same type scale.

export function Section({ id, className = '', children, label }) {
  return (
    <section id={id} aria-label={label} className={`scroll-mt-20 py-10 sm:py-14 ${className}`}>
      <div className="wrap">{children}</div>
    </section>
  );
}

export function SectionTitle({ title, intro, action }) {
  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <h2 className="text-[24px] font-bold leading-tight text-foreground sm:text-[30px]">{title}</h2>
        {intro && <p className="mt-2 text-ink-muted sm:text-lg">{intro}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

// Blue textured band at the top of every inner page (the portal's hero treatment).
// It slides under the transparent header (-mt-16 pt-16) and fades into the page ground.
export function PageHeader({ title, intro, children }) {
  return (
    <div className="landing-hero -mt-16 pt-16">
      <div className="wrap pt-8 pb-24 sm:pt-12 sm:pb-28">
        <h1 className="max-w-[22ch] text-[32px] font-bold leading-[1.1] tracking-tight text-white sm:text-[44px]">{title}</h1>
        {intro && <p className="mt-3 max-w-[60ch] text-lg text-white">{intro}</p>}
        {children && <div className="mt-6 flex flex-col gap-2 sm:flex-row">{children}</div>}
      </div>
    </div>
  );
}

// A panel of rows (title + body), the portal's "How booking works" pattern.
export function RowsPanel({ rows, className = '', label }) {
  return (
    <div className={`panel p-2 ${className}`} aria-label={label}>
      {rows.map((r) => (
        <div key={r.title} className="px-4 py-4">
          <h3 className="text-[17px] font-semibold text-foreground">{r.title}</h3>
          <p className="mt-1 text-ink-muted">{r.body}</p>
        </div>
      ))}
    </div>
  );
}
