import { Archivo } from 'next/font/google';
import { experiences, personal, projects, skills, type Experience, type Project } from '@/data/portfolio';
import Wall from './Wall';
import styles from './design.module.css';

const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--archivo' });
export const metadata = { title: 'Posters' };

const [point, rave, minga, atomic, jusaves] = experiences;
const [riftr] = projects;
const work = [
  { id: 'point', entry: point, label: '100', caption: 'Broker integration live in production within 100 days of joining.' },
  { id: 'rave', entry: rave, label: '800K', caption: 'Daily active users on the Rave platform.' },
  { id: 'riftr', entry: riftr, label: '0', caption: 'Raw files or keys on the server.' },
  { id: 'atomic', entry: atomic, label: '80%', caption: 'Improvement in query speed.' },
  { id: 'minga', entry: minga, label: '20K+', caption: 'Students and teachers daily across 50+ schools.' },
  { id: 'jusaves', entry: jusaves, label: '2M', caption: 'Products in the recommendation engine’s catalog.' },
];
const stops = [
  { id: 'cover', label: 'Cover' },
  ...work.map(({ id, label, entry }) => ({ id, label, company: 'company' in entry ? entry.company : entry.name })),
  { id: 'skills', label: 'Skills' },
];

function Contacts() {
  return (
    <div className={styles.contacts}>
      <a href={`mailto:${personal.email}`}>{personal.email}</a>
      <a href={personal.linkedin}>LinkedIn</a>
      <a href={personal.github}>GitHub</a>
      <a href={personal.resumeUrl}>Resume</a>
    </div>
  );
}

function Lettering({ text, design }: { text: string; design?: string }) {
  const vertical = design === 'rave' || design === 'skills';
  const dense = design === 'minga';
  const speed = design === 'atomic';
  const type = <text x="-3" y="70" fontSize="100" textLength="206" lengthAdjust="spacingAndGlyphs">{text}</text>;
  return (
    <svg aria-hidden="true" className={styles.type} preserveAspectRatio="none"
      viewBox={vertical ? '64 -65 72 200' : dense ? '0 -55 200 182' : '0 0 200 72'}>
      <g transform={vertical ? 'rotate(-90 100 35)' : undefined}>
        {dense && (
          <g fill="none" stroke="currentColor" strokeWidth="0.8">
            <g transform="translate(24 -72)">{type}</g>
            <g transform="translate(-24 72)">{type}</g>
          </g>
        )}
        {type}
        {speed && (
          <svg x="160" width="40" height="72" viewBox="160 0 40 72">
            <rect x="160" width="40" height="72" />
            <g fill="var(--paper)">{type}</g>
          </svg>
        )}
      </g>
    </svg>
  );
}

function Cover() {
  return (
    <section id="cover" aria-labelledby="cover-title" className={`${styles.poster} ${styles.cover}`} tabIndex={0}>
      <div className={styles.byline}><p>{personal.role}</p><p>{personal.location}</p></div>
      <h1 id="cover-title" aria-label={personal.name}>
        {personal.name.toUpperCase().split(' ').map(word => <Lettering key={word} text={word} />)}
      </h1>
      <a href="#point" className={styles.arrow} aria-label={`View work, starting with ${point.company}`}>
        <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0 35H48L12 0H49L100 50L49 100H12L48 65H0Z" />
        </svg>
      </a>
      <Contacts />
    </section>
  );
}

function Imprint({ entry, id }: { entry: Experience | Project; id: string }) {
  const job = 'company' in entry;
  return (
    <header className={styles.imprint}>
      <h2 id={`${id}-title`}>{job ? entry.company : <a href={entry.link}>{entry.name}</a>}</h2>
      <div>
        <p>{job ? entry.role : 'Project'}{job && entry.coop && ' (co-op)'}</p>
        <p>{entry.date}{job && ` · ${entry.location}`}</p>
      </div>
      <p>{entry.tech.join(', ')}</p>
    </header>
  );
}

function Work({ poster: { id, entry, label, caption } }: { poster: typeof work[number] }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`${styles.poster} ${styles.job} ${styles[id]}`} tabIndex={0}>
      <Imprint entry={entry} id={id} />
      <figure className={styles.figure}>
        <div className={styles.art} aria-hidden="true">
          {id === 'riftr' ? <div className={styles.zero} /> : <Lettering text={label} design={id} />}
        </div>
        <figcaption>
          {id === 'point' && (
            <svg viewBox="0 0 98 98" preserveAspectRatio="xMinYMid meet" aria-hidden="true">
              <pattern id="days" width="10" height="10" patternUnits="userSpaceOnUse">
                <rect width="8" height="8" />
              </pattern>
              <rect width="98" height="98" fill="url(#days)" />
            </svg>
          )}
          {id !== 'point' && <span className={styles.hidden}>{label} </span>}
          {caption}
        </figcaption>
      </figure>
      <ul className={styles.notes}>
        {entry.bullets?.map(bullet => (
          <li key={bullet}>
            {bullet.split('**').map((part, index) => index % 2 ? <strong key={index}>{part}</strong> : part)}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Closing() {
  const { education } = personal;
  const groups = [
    ['Languages', skills.languages, [4]],
    ['Backend & data', skills.backendData, [4, 8]],
    ['Frontend & mobile', skills.frontendMobile, [3]],
    ['Cloud & engineering', skills.cloudEngineering, [4, 8]],
  ] as const;
  return (
    <section id="skills" aria-labelledby="skills-title" className={`${styles.poster} ${styles.skills}`} tabIndex={0}>
      <h2 id="skills-title" aria-label="Skills">
        <Lettering text="SKILLS" design="skills" />
        <span>Skills</span>
      </h2>
      <dl>
        {groups.map(([group, items, breaks]) => (
          <div key={group}>
            <dt>{group}</dt>
            <dd>
              <span>{items.join(', ')}</span>
              {[0, ...breaks].map((start, i) => (
                <svg key={start} viewBox="0 0 600 91" preserveAspectRatio="none" aria-hidden="true">
                  <text y="70" fontSize="100" textLength="600" lengthAdjust="spacingAndGlyphs">
                    {items.slice(start, breaks[i]).join(', ')}
                  </text>
                </svg>
              ))}
            </dd>
          </div>
        ))}
      </dl>
      <div className={styles.education}>
        <h2>Education</h2>
        <div><strong>{education.school}</strong><p>{education.degree}, {education.graduated} · <span>{personal.location} · GPA {education.gpa}</span></p></div>
        <div><strong>{education.award}</strong><p>{education.awardDetail}</p></div>
      </div>
      <Contacts />
    </section>
  );
}

export default function Posters() {
  return (
    <main className={`${styles.root} ${archivo.variable}`}>
      <Wall stops={stops}>
        <Cover />
        {work.map(poster => <Work key={poster.id} poster={poster} />)}
        <Closing />
      </Wall>
    </main>
  );
}
