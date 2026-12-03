import { Fragment } from 'react';
import { education, certifications } from '../data/experience';
import { Section, Row, Divider } from './Section';

export default function Education() {
  return (
    <Section id="education" title="Education and certifications">
      {education.map((item, i) => (
        <Fragment key={item.school}>
          {i > 0 && <Divider />}
          <Row aside={<p className="font-medium text-ink">{item.when}</p>}>
            <div className="animate-on-scroll">
              <h3 className="font-display text-2xl sm:text-3xl tracking-tight">
                {item.school}
              </h3>
              <p className="mt-1 text-[15px] text-muted">
                {item.program}, {item.where}
              </p>
            </div>
          </Row>
        </Fragment>
      ))}

      <Divider />

      <Row aside={<p className="font-medium text-ink">Certifications</p>}>
        <ul>
          {certifications.map((cert, i) => (
            <li
              key={cert.name}
              className={`animate-on-scroll flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-6 py-3 ${
                i > 0 ? 'border-t border-rule' : 'pt-0'
              }`}
            >
              <span className="text-[15px]">{cert.name}</span>
              <span className="text-sm text-muted">{cert.issuer}</span>
            </li>
          ))}
        </ul>
      </Row>
    </Section>
  );
}
