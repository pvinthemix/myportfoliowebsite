import React from 'react';

export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="py-14 sm:py-20">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="draw h-px bg-ink" />
        <h2 className="font-display text-4xl sm:text-5xl tracking-tight mt-5 mb-10 sm:mb-14">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

// Two columns on desktop: a note that sticks on the left (dates, labels)
// and the content on the right.
export function Row({
  id,
  aside,
  children,
}: {
  id?: string;
  aside: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div id={id} className="lg:grid lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-10">
      <div className="lg:sticky lg:top-24 lg:self-start mb-3 lg:mb-0 text-sm text-muted tabular-nums">
        {aside}
      </div>
      <div>{children}</div>
    </div>
  );
}

export function Divider() {
  return <div className="draw h-px bg-rule my-10 sm:my-12" />;
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-[15px] leading-relaxed text-muted">
          <span className="mt-[0.65em] h-1 w-1 flex-shrink-0 rounded-full bg-rust" />
          <span className="max-w-[70ch]">{item}</span>
        </li>
      ))}
    </ul>
  );
}
