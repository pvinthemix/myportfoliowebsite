import { stats } from '../data/experience';

export default function Numbers() {
  return (
    <section aria-label="Career highlights">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="draw h-px bg-rule" />
        <ul className="grid grid-cols-2 lg:grid-cols-5 gap-x-8">
          {stats.map((stat) => (
            <li key={stat.label} className="py-7 animate-on-scroll">
              <p className="font-display text-5xl tracking-tight tabular-nums">
                {stat.value}
                {stat.suffix}
              </p>
              <p className="mt-2 text-sm leading-snug text-muted">{stat.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
