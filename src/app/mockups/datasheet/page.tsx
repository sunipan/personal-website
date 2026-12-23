import type { Metadata } from 'next';
import { IBM_Plex_Sans, IBM_Plex_Sans_Condensed } from 'next/font/google';
import type { ReactNode } from 'react';
import { experiences, personal, projects, skills } from '@/data/portfolio';
import Contents from './Contents';
import Pinout, { PinProvider } from './Pinout';
import styles from './design.module.css';

const sans = IBM_Plex_Sans({ subsets: ['latin'], variable: '--plex' });
const condensed = IBM_Plex_Sans_Condensed({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--condensed' });

export const metadata: Metadata = { title: 'SU14 | Engineering data sheet' };

const [point, rave, , atomic] = experiences;
const [riftr] = projects;
const { education } = personal;
const roles = experiences.map((job, i) => ({ ...job, number: `5.${i + 1}`, id: `role-${i + 1}`, name: job.company, page: i < 3 ? 2 : 3 }));
const application = { id: 'application', number: '6', name: riftr.name, tech: riftr.tech, page: 3 };
const sections = [
  { id: 'features', number: '1', name: 'Features', page: 1 },
  { id: 'applications', number: '2', name: 'Applications', page: 1 },
  { id: 'description', number: '3', name: 'Description', page: 1 },
  { id: 'performance', number: '4', name: 'Performance characteristics', page: 1 },
  { id: 'experience', number: '5', name: 'Functional description', page: 2 },
  ...roles.map(({ id, number, name, page }) => ({ id, number, name, page })),
  { id: application.id, number: application.number, name: 'Application example', page: application.page },
  { id: 'functions', number: '7', name: 'Pin functions', page: 4 },
  { id: 'history', number: '8', name: 'Revision history', page: 4 },
  { id: 'qualification', number: '9', name: 'Qualification', page: 4 },
  { id: 'contact', number: '10', name: 'Ordering information', page: 4 },
];

const groups = [
  { group: 'Languages', pins: ['TypeScript', 'Kotlin', 'Java', 'Python', 'PHP'], functions: skills.languages },
  { group: 'Frontend & mobile', pins: ['Android', 'Next.js'], functions: skills.frontendMobile },
  { group: 'Backend & data', pins: ['Node.js', 'MongoDB', 'PostgreSQL', 'Snowflake', 'Ruby on Rails'], functions: skills.backendData },
  { group: 'Cloud & engineering', pins: ['Cloudflare R2', 'Azure'], functions: skills.cloudEngineering },
];
const pins = groups.flatMap((group) => group.pins.map((name) => ({
  name,
  links: [...roles, application].filter((job) => job.tech.includes(name)).map((job) => ({ id: job.id, text: `${job.number} ${job.name}` })),
})));

function revision(i: number) {
  return String.fromCharCode(64 + roles.length - i);
}

function Sheet({ page, children }: { page: number; children: ReactNode }) {
  return (
    <article className={styles.sheet} aria-label={`Page ${page} of 4`}>
      <header className={styles.running}>
        <b>SU14</b><span>Product data sheet</span>
        <strong>Rev. {revision(0)}</strong><time dateTime={point.start}>{point.date.split(' – ')[0]}</time>
      </header>
      <div className={styles.copy}>{children}</div>
      <footer className={styles.footer}>
        <a href="#contents">Back to contents</a><span>{personal.name} · SU14</span><b>Page {page} of 4</b>
      </footer>
    </article>
  );
}

function Heading({ id }: { id: string }) {
  const section = sections.find((item) => item.id === id)!;
  return <h2 id={id}><span>{section.number}</span>{section.name}</h2>;
}

function Bullets({ items }: { items: string[] }) {
  return <ul>{items.map((text) => (
    <li key={text}>{text.split('**').map((part, i) => i % 2 ? <strong key={i}>{part}</strong> : part)}</li>
  ))}</ul>;
}

function measurement(bullets: string[], pattern: RegExp) {
  for (const bullet of bullets) {
    const match = bullet.match(pattern);
    if (match) return match;
  }
  throw new Error(`No résumé measurement matches ${pattern}`);
}

const [, delivery] = measurement(point.bullets, /within (\d+) days/);
const [, merged, repos, reviews, months] = measurement(point.bullets, /(\d+) PRs across (\d+) repos.+?(\d+) more.+?(\d+) months/);
const [, crashFree] = measurement(rave.bullets, /(\d+)%\+/);
const [, daily] = measurement(rave.bullets, /(\d+K) DAU/);
const [, minimum, maximum] = measurement(atomic.bullets, /(\d+)-(\d+)km/);
const [, upload] = measurement(riftr.bullets!, /(\d+)MB/);
const pointPeriod = `${point.company}, first ${months} months`;
const metrics = [
  ['Time to production', `${point.company}, broker integration from joining`, '', '', delivery, 'days'],
  ['Pull requests merged', pointPeriod, '', merged, '', 'PRs'],
  ['Pull requests reviewed', pointPeriod, '', reviews, '', 'PRs'],
  ['Repositories changed', pointPeriod, '', repos, '', 'repos'],
  ['Crash-free rate', `${rave.company}, rate helped maintain`, crashFree, '', '', '%'],
  ['Daily active users¹', `${rave.company}, platform total`, '', daily, '', 'users'],
  ['Friend discovery radius', `${atomic.company}, Village App`, minimum, '', maximum, 'km'],
  ['File size', `${riftr.name}, encrypted upload`, '', '', upload, 'MB'],
];

function Performance() {
  return (
    <section>
      <Heading id="performance" />
      <table className={styles.metrics}>
        <caption>Table 1. Reported values and operating limits</caption>
        <thead><tr>{['Parameter', 'Conditions', 'Min', 'Typ', 'Max', 'Unit'].map((name) => <th key={name} scope="col">{name}</th>)}</tr></thead>
        <tbody>{metrics.map(([label, conditions, min, typ, max, unit]) => (
          <tr key={label}>
            <th scope="row">{label}</th><td>{conditions}</td>
            <td data-label="Min">{min}</td><td data-label="Typ">{typ}</td><td data-label="Max">{max}</td><td data-label="Unit">{unit}</td>
          </tr>
        ))}</tbody>
      </table>
      <p className={styles.note}>Typ lists observed values, not averages. ¹ Platform usage, not users added by the Friends Page.</p>
    </section>
  );
}

function Overview() {
  return (
    <>
      <div className={styles.title}>
        <h1>{personal.name}<span>{personal.role}</span></h1>
        <div>
          <p>{personal.location}</p>
          <a href={`mailto:${personal.email}`}>{personal.email}</a>
          <div><a href={personal.resumeUrl}>Résumé (PDF)</a> · <a href="#contact">Contact</a><span> · <a href="#contents">Contents</a></span></div>
        </div>
      </div>
      <div className={styles.overview}>
        <div>
          <Heading id="features" />
          <ul>
            <li>Salesforce broker integration in production within <strong>{delivery} days</strong> of joining {point.company}</li>
            <li>Reusable age-verification SDK with CameraX and ML Kit face detection</li>
            <li>Encrypted uploads up to <strong>{upload} MB</strong></li>
          </ul>
          <Heading id="applications" />
          <ul>
            <li>Loan processing and document extraction</li>
            <li>Social discovery and mobile advertising</li>
            <li>End-to-end encrypted file sharing</li>
          </ul>
          <Heading id="description" />
          <p>At <a href="#role-1">{point.company}</a>, Sebi automated broker rejections and offer holds. At <a href="#role-2">{rave.company}</a>, he shipped the Friends Page as one of two Android engineers.</p>
        </div>
        <Pinout pins={pins} />
      </div>
      <Performance />
    </>
  );
}

function Job({ job }: { job: typeof roles[number] }) {
  return (
    <section className={styles.job} id={job.id}>
      <h3><span>{job.number}</span>{job.company}<time>{job.date}</time></h3>
      <div className={styles.jobTitle}>{job.role}{job.coop && ' (Co-op)'}<span>{job.location}</span></div>
      <p className={styles.tech}>{job.tech.join(', ')}</p>
      <Bullets items={job.bullets} />
    </section>
  );
}

function Application() {
  return (
    <section className={styles.example}>
      <Heading id="application" />
      <div className={styles.jobTitle}><a href={riftr.link}>{riftr.name}</a><span>{riftr.date}</span></div>
      <p className={styles.tech}>{riftr.tech.join(', ')}</p>
      <figure className={styles.diagram}>
        <svg viewBox="0 0 340 146" role="img" aria-label="Browser encrypts each file with AES-256-GCM and a per-file data encryption key. Only encrypted data is uploaded directly to Cloudflare R2. The server validates the upload without raw files or keys.">
          <g fill="none" stroke="currentColor">
            <rect x="1" y="1" width="139" height="72" />
            <rect x="220" y="1" width="119" height="72" />
            <rect x="1" y="102" width="338" height="43" strokeDasharray="4 2" />
            <path d="M140 37H216M70 73V99" />
          </g>
          <path d="M220 37L211 33V41ZM70 102L66 94H74Z" />
          <g textAnchor="middle">
            <text x="70" y="21" fontWeight="bold">Browser</text>
            <text x="70" y="41">AES-256-GCM</text>
            <text x="70" y="59">Per-file DEK</text>
            <text x="180" y="29">Direct</text><text x="180" y="53">upload</text>
            <text x="280" y="31" fontWeight="bold">Cloudflare R2</text>
            <text x="280" y="51">Ciphertext</text>
            <text x="150" y="92">Upload session</text>
            <text x="170" y="120" fontWeight="bold">Server · Multipart validation</text>
            <text x="170" y="137">No raw files or keys</text>
          </g>
        </svg>
        <figcaption><b>Figure 2.</b> {riftr.name} upload path</figcaption>
      </figure>
      <Bullets items={riftr.bullets!} />
    </section>
  );
}

function Reference() {
  return (
    <>
      <section>
        <Heading id="functions" />
        <table>
          <caption>Table 2. Skill groups by pin range in <a href="#pinout">Figure 1</a></caption>
          <thead><tr><th scope="col">Group</th><th scope="col">Pins</th><th scope="col">Functions</th></tr></thead>
          <tbody>{groups.map(({ group, pins: names, functions }) => {
            const first = pins.findIndex(({ name }) => name === names[0]) + 1;
            return (
              <tr key={group}>
                <th scope="row">{group}</th><td data-label="Pins">{first}–{first + names.length - 1}</td><td>{functions.join(', ')}</td>
              </tr>
            );
          })}</tbody>
        </table>
      </section>
      <section>
        <Heading id="history" />
        <table className={styles.history}>
          <caption>Table 3. Employment record, most recent first</caption>
          <thead><tr><th scope="col">Rev.</th><th scope="col">Period</th><th scope="col">Company</th><th scope="col">Role</th></tr></thead>
          <tbody>{roles.map((job, i) => (
            <tr key={job.id}>
              <th scope="row" data-label="Rev.">{revision(i)}</th><td>{job.date}</td>
              <td><a href={`#${job.id}`}>{job.number} {job.company}</a></td><td>{job.role}{job.coop && ' (Co-op)'}</td>
            </tr>
          ))}</tbody>
        </table>
      </section>
      <section>
        <Heading id="qualification" />
        <div className={styles.jobTitle}>{education.school}<span>{personal.location} · {education.graduated}</span></div>
        <p>{education.degree} · GPA {education.gpa}</p>
        <p>{education.award}. {education.awardDetail}.</p>
      </section>
      <section>
        <Heading id="contact" />
        <table className={styles.contact}>
          <caption>Table 4. Contact and documentation</caption>
          <tbody>
            <tr><th scope="row">Email</th><td><a href={`mailto:${personal.email}`}>{personal.email}</a></td></tr>
            <tr><th scope="row">LinkedIn</th><td><a href={personal.linkedin}>{personal.linkedin.replace(/^https:\/\/(www\.)?|\/$/g, '')}</a></td></tr>
            <tr><th scope="row">GitHub</th><td><a href={personal.github}>{personal.github.replace('https://', '')}</a></td></tr>
            <tr><th scope="row">Résumé</th><td><a href={personal.resumeUrl}>{personal.name} (PDF)</a></td></tr>
          </tbody>
        </table>
      </section>
    </>
  );
}

export default function Datasheet() {
  return (
    <main className={`${styles.root} ${sans.variable} ${condensed.variable}`} id="part">
      <PinProvider>
        <div className={styles.pages}>
          <Sheet page={1}><Overview /></Sheet>
          <Sheet page={2}>
            <Heading id="experience" />
            {roles.slice(0, 3).map((job) => <Job key={job.id} job={job} />)}
          </Sheet>
          <Sheet page={3}>
            <h2><span>5</span>Functional description (continued)</h2>
            {roles.slice(3).map((job) => <Job key={job.id} job={job} />)}
            <Application />
          </Sheet>
          <Sheet page={4}><Reference /></Sheet>
        </div>
        <Contents entries={sections} />
      </PinProvider>
    </main>
  );
}
