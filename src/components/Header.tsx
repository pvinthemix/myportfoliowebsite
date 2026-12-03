import { ArrowUpRight } from 'lucide-react';
import { jobs } from '../data/experience';

const year = (ym: string) => ym.slice(0, 4);

// "Workforce management and payroll"
const asPhrase = (domains: string[]) =>
  domains.map((d, i) => (i === 0 ? d : d.toLowerCase())).join(' and ');

export default function Header() {
  return (
    <header className="pt-32 sm:pt-44 pb-14 sm:pb-20">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <h1 className="font-display text-[clamp(3.25rem,11vw,7.5rem)] leading-[1.02] tracking-tight">
          <span className="mask">
            <span className="block animate-rise">Paul</span>
          </span>{' '}
          <span className="mask">
            <span className="block animate-rise" style={{ animationDelay: '0.12s' }}>
              Vangelakos
            </span>
          </span>
        </h1>

        <p
          className="mt-7 max-w-2xl text-lg sm:text-xl leading-relaxed text-muted animate-fade-in"
          style={{ animationDelay: '0.5s' }}
        >
          Product manager with a software engineering background. I build B2B
          SaaS, API integrations, and AI products, working close to engineering
          and close to customers.
        </p>

        <div
          className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-[15px] font-medium animate-fade-in"
          style={{ animationDelay: '0.65s' }}
        >
          <a href="mailto:paulvangelakos@gmail.com" className="link-draw">
            paulvangelakos@gmail.com
          </a>
          <a
            href="https://linkedin.com/in/paulvangelakos"
            target="_blank"
            rel="noopener noreferrer"
            className="link-draw inline-flex items-center gap-1"
          >
            LinkedIn
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        <div className="mt-16 sm:mt-24">
          <p
            className="text-sm text-muted mb-4 animate-fade-in"
            style={{ animationDelay: '0.75s' }}
          >
            Domains I've worked in
          </p>
          <nav
            aria-label="Domains"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8"
          >
            {jobs.map((job, i) => (
              <a key={job.slug} href={`#${job.slug}`} className="group block">
                <span
                  className="block h-px bg-ink origin-left animate-grow"
                  style={{ animationDelay: `${0.8 + i * 0.12}s` }}
                />
                <span
                  className="block animate-fade-in"
                  style={{ animationDelay: `${1 + i * 0.12}s` }}
                >
                  <span className="block mt-3 font-display italic text-2xl leading-snug text-rust">
                    {asPhrase(job.domains)}
                  </span>
                  <span className="block mt-2 text-sm text-muted group-hover:text-ink transition-colors">
                    {job.short}, {year(job.start)} to{' '}
                    {job.end ? year(job.end) : 'present'}
                  </span>
                </span>
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
