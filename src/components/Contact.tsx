import { ArrowUpRight } from 'lucide-react';
import { Section } from './Section';

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <div className="animate-on-scroll">
        <p className="max-w-2xl text-lg leading-relaxed text-muted">
          If you're looking for a product leader who bridges technical depth
          with business impact, I'd love to chat.
        </p>
        <a
          href="mailto:paulvangelakos@gmail.com"
          className="link-draw inline-block mt-8 font-display text-[clamp(1.6rem,6vw,3.5rem)] leading-tight tracking-tight break-all sm:break-normal"
        >
          paulvangelakos@gmail.com
        </a>
        <div className="mt-6">
          <a
            href="https://linkedin.com/in/paulvangelakos"
            target="_blank"
            rel="noopener noreferrer"
            className="link-draw inline-flex items-center gap-1 text-[15px] font-medium text-rust"
          >
            Connect on LinkedIn
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </Section>
  );
}
