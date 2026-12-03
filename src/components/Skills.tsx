import { Fragment } from 'react';
import { skills } from '../data/experience';
import { Section, Row } from './Section';

export default function Skills() {
  return (
    <Section id="skills" title="Skills">
      {skills.map((group, i) => (
        <Fragment key={group.name}>
          {i > 0 && <div className="draw h-px bg-rule my-6" />}
          <Row aside={<p className="font-medium text-ink">{group.name}</p>}>
            <p className="max-w-[70ch] text-[15px] leading-relaxed text-muted animate-on-scroll">
              {group.items.join(', ')}
            </p>
          </Row>
        </Fragment>
      ))}
    </Section>
  );
}
