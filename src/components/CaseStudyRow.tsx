import React, { useId, useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import type { CaseStudy } from '../data/experience';
import { BulletList } from './Section';

function DetailBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h5 className="text-sm font-semibold mb-2">{title}</h5>
      {children}
    </div>
  );
}

export default function CaseStudyRow({
  study,
  heading = 'h5',
  bare = false,
}: {
  study: CaseStudy;
  heading?: 'h3' | 'h5';
  bare?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const Heading = heading;
  const d = study.detail;

  return (
    <article className={`animate-on-scroll ${bare ? '' : 'py-7 border-b border-rule'}`}>
      <div className="flex flex-col sm:flex-row gap-5 sm:gap-6">
        {study.image && (
          <div className="sm:w-44 flex-shrink-0">
            <div className="aspect-[4/3] overflow-hidden rounded-[3px] bg-rule/40">
              <img
                src={study.image}
                alt={study.alt ?? study.title}
                loading="lazy"
                className="w-full h-full object-cover grayscale-[40%] hover:grayscale-0 hover:scale-[1.03] transition duration-700"
              />
            </div>
          </div>
        )}

        <div className="min-w-0">
          <p className="text-sm text-muted">
            {study.company}
            {study.status && (
              <span className="font-medium text-rust">, {study.status}</span>
            )}
          </p>
          <Heading
            className={`font-display tracking-tight leading-snug mt-0.5 ${
              heading === 'h3' ? 'text-3xl' : 'text-2xl'
            }`}
          >
            {study.displayTitle ?? study.title}
          </Heading>
          <p className="mt-2 max-w-[65ch] text-[15px] leading-relaxed text-muted">
            {study.description}
          </p>
          {study.impact && (
            <p className="mt-2 max-w-[60ch] font-display italic text-lg leading-snug">
              {study.impact}
            </p>
          )}

          {d && (
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium">
              <button
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                aria-controls={panelId}
                className="link-draw inline-flex items-center gap-1"
              >
                {open ? 'Hide the breakdown' : 'Read the breakdown'}
                <ChevronDown
                  size={16}
                  aria-hidden="true"
                  className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
                />
              </button>
              {d.link && (
                <a
                  href={d.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-draw inline-flex items-center gap-1 text-rust"
                >
                  {d.linkText}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      {d && (
        <div
          id={panelId}
          className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${
            open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className={`overflow-hidden ${open ? '' : 'invisible'}`}>
            <div className="mt-6 pl-5 border-l border-rust grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-7">
              <DetailBlock title="Context and challenge">
                <p className="text-[15px] leading-relaxed text-muted">{d.context}</p>
              </DetailBlock>
              <DetailBlock title="What I did">
                <BulletList items={d.role} />
              </DetailBlock>
              {d.agenticArchitecture && (
                <DetailBlock title="Agentic architecture">
                  <BulletList items={d.agenticArchitecture} />
                </DetailBlock>
              )}
              {d.howBuilt && (
                <DetailBlock title="How it was built">
                  <BulletList items={d.howBuilt} />
                </DetailBlock>
              )}
              <DetailBlock title="Results">
                <BulletList items={d.outcomes} />
              </DetailBlock>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
