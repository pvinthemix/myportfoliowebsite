import { Fragment } from 'react';
import { projects } from '../data/experience';
import { Section, Row, Divider } from './Section';
import CaseStudyRow from './CaseStudyRow';

export default function Projects() {
  return (
    <Section id="projects" title="Personal projects">
      {projects.map((project, i) => (
        <Fragment key={project.title}>
          {i > 0 && <Divider />}
          <Row aside={<p className="font-medium text-ink">{project.dates}</p>}>
            <CaseStudyRow study={project} heading="h3" bare />
          </Row>
        </Fragment>
      ))}
    </Section>
  );
}
