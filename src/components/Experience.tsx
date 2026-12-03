import { Fragment } from 'react';
import { jobs } from '../data/experience';
import { Section, Row, Divider, BulletList } from './Section';
import CaseStudyRow from './CaseStudyRow';

export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      {jobs.map((job, i) => (
        <Fragment key={job.slug}>
          {i > 0 && <Divider />}
          <Row
            id={job.slug}
            aside={
              <>
                <p className="font-medium text-ink">{job.dates}</p>
                <p className="mt-1">{job.location}</p>
              </>
            }
          >
            <div className="animate-on-scroll">
              <h3 className="font-display text-3xl sm:text-4xl tracking-tight">
                {job.company}
              </h3>
              <p className="mt-1 font-display italic text-xl text-rust">
                {job.domains.map((d, i) => (i === 0 ? d : d.toLowerCase())).join(', ')}
              </p>
            </div>

            {job.roles.map((role) => (
              <div key={role.title} className="mt-6 animate-on-scroll">
                <h4 className="font-semibold mb-2">{role.title}</h4>
                <BulletList items={role.bullets} />
              </div>
            ))}

            {job.caseStudies.length > 0 && (
              <div className="mt-10">
                <h4 className="text-sm text-muted pb-3 border-b border-rule">
                  {job.caseStudies.length === 1 ? 'Case study' : 'Case studies'}
                </h4>
                {job.caseStudies.map((study) => (
                  <CaseStudyRow key={study.title} study={study} />
                ))}
              </div>
            )}
          </Row>
        </Fragment>
      ))}
    </Section>
  );
}
