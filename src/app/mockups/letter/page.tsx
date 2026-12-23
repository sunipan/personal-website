import type { Metadata } from 'next';
import { Literata } from 'next/font/google';
import { experiences, personal, projects, skills, type Experience } from '@/data/portfolio';
import { Detail, Letter, Phrase } from './Letter';
import styles from './design.module.css';

export const metadata: Metadata = { title: 'A letter' };

const literata = Literata({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-letter',
});

const [point, rave, minga, atomic, jusaves] = experiences;
const [riftr] = projects;
const { education } = personal;

function Bullets({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map(item => (
        <li key={item}>
          {item.split('**').map((part, i) => i % 2 ? <strong key={i}>{part}</strong> : part)}
        </li>
      ))}
    </ul>
  );
}

function Job({ job }: { job: Experience }) {
  return (
    <>
      <div className={styles.margin}>
        <p>{job.date}</p>
        <p>{job.location}</p>
      </div>
      <p><strong>{job.role} at {job.company}</strong>{job.coop && ' (co-op)'}</p>
      <p className={styles.tech}>{job.tech.join(', ')}</p>
      <Bullets items={job.bullets} />
    </>
  );
}

export default function LetterPage() {
  return (
    <main className={`${styles.root} ${literata.variable}`}>
      <Letter>
        <header>
          <h1>Hi, I’m <i>{personal.name}</i>.</h1>
          <p className={styles.links}>
            <a href={`mailto:${personal.email}`}>{personal.email}</a>
            <a href={personal.linkedin}>LinkedIn</a>
            <a href={personal.github}>GitHub</a>
            <a href={personal.resumeUrl}>Resume</a>
          </p>
        </header>

        <div>
          <p>
            I’m a {personal.role.toLowerCase()} in {personal.location.split(',')[0]}. I track down
            bugs that block loans and closings at <Phrase id="point" label={point.company} suffix=".">
              {' '}I traced document crashes to invisible characters and recovered records lost
              during Salesforce outages.
            </Phrase>{' '}
            I led our Salesforce broker integration end to end. It went live within my first 100 days.
          </p>
          <Detail id="point"><Job job={point} /></Detail>
        </div>

        <div>
          <p>
            At <Phrase id="rave" label={rave.company} suffix=",">
              {' '}I diagnosed memory leaks and worked on age verification.
            </Phrase>{' '}
            I built the Friends Page as one of two Android engineers on a platform with 800,000 daily users.
          </p>
          <Detail id="rave"><Job job={rave} /></Detail>
        </div>

        <div>
          <p>
            I studied computer science at{' '}
            <Phrase id="ubc" label="UBC"> in Vancouver</Phrase> and did{' '}
            <Phrase id="co-ops" label="three co-ops" suffix=".">
              {' '}I worked at <Phrase id="minga" label={minga.company} suffix="," />{' '}
              <Phrase id="atomic47" label={atomic.company} suffix="," /> and{' '}
              <Phrase id="jusaves" label={jusaves.company} suffix="." />
            </Phrase>
          </p>
          <Detail id="ubc">
            <p className={styles.margin}>Graduated {education.graduated}<br />{personal.location}</p>
            <p><strong>{education.school}</strong></p>
            <p>{education.degree}, GPA {education.gpa}</p>
            <p>{education.award}. {education.awardDetail}.</p>
          </Detail>
          <Detail id="minga"><Job job={minga} /></Detail>
          <Detail id="atomic47"><Job job={atomic} /></Detail>
          <Detail id="jusaves"><Job job={jusaves} /></Detail>
        </div>

        <div>
          <p>
            I built{' '}
            <Phrase id="riftr" label={riftr.name}> with end-to-end encryption</Phrase>{' '}
            so you can share files without giving the server the key.
          </p>
          <Detail id="riftr">
            <p className={styles.margin}>{riftr.date}</p>
            <p><a href={riftr.link}>{riftr.name}</a></p>
            <p className={styles.tech}>{riftr.tech.join(', ')}</p>
            {riftr.bullets && <Bullets items={riftr.bullets} />}
          </Detail>
        </div>

        <div>
          <p>
            Questions about <Phrase id="skills" label="the tools I use" suffix="?" />{' '}
            <a href={`mailto:${personal.email}`}>Write to me</a>.
          </p>
          <Detail id="skills">
            <p><strong>Languages:</strong> {skills.languages.join(', ')}</p>
            <p><strong>Backend and data:</strong> {skills.backendData.join(', ')}</p>
            <p><strong>Frontend and mobile:</strong> {skills.frontendMobile.join(', ')}</p>
            <p><strong>Cloud and engineering:</strong> {skills.cloudEngineering.join(', ')}</p>
          </Detail>
        </div>
      </Letter>
    </main>
  );
}
