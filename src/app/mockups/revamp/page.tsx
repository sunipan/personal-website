import localFont from 'next/font/local';
import { Source_Code_Pro } from 'next/font/google';
import { experiences, personal, projects, skills, type Experience } from '@/data/portfolio';
import { NavDots } from './NavDots';
import s from './design.module.css';

const general = localFont({
  src: '../../../../public/fonts/GeneralSans-Medium.woff',
  weight: '500',
  variable: '--general',
});
const code = Source_Code_Pro({ subsets: ['latin'], variable: '--code' });

export const metadata = { title: personal.role };

const links = [
  ['LinkedIn', personal.linkedin, 'M6 9v10M6 5v.1M11 19V9m0 4a4 4 0 0 1 8 0v6'],
  ['GitHub', personal.github, 'M9 21v-3c0-1 .3-1.7 1-2-4-.5-7-1.9-7-6 0-1.6.5-3 1.6-4C4.3 5 4 4 4.8 2.5 6 2.5 7.7 3.3 9 4a14 14 0 0 1 6 0c1.3-.7 3-1.5 4.2-1.5.8 1.5.5 2.5.2 3.5A5.4 5.4 0 0 1 21 10c0 4.1-3 5.5-7 6 .7.3 1 1 1 2v3m-6-2c-5 1-4-3-7-3'],
  ['Email', `mailto:${personal.email}`, 'M2 5h20v14H2zM2 6l10 7L22 6'],
  ['Resume', personal.resumeUrl, 'M14 2H5v20h14V7zM14 2v5h5M9 12h6m-6 4h6'],
];

const groups = [
  ['Languages', skills.languages],
  ['Backend & data', skills.backendData],
  ['Frontend & mobile', skills.frontendMobile],
  ['Cloud & engineering', skills.cloudEngineering],
] as const;

function Mark({ text }: { text: string }) {
  return (
    <span className={s.mark}>
      <svg viewBox="0 0 58 81" aria-hidden="true"><path d="M52 6L10 40.5L52 75" /></svg>
      <span className={s.slash} aria-hidden="true" />
      <span className={s.name}><span>{text}</span></span>
      <svg viewBox="0 0 58 81" aria-hidden="true"><path d="M6 6L48 40.5L6 75" /></svg>
    </span>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className={s.bullets}>
      {items.map(item => (
        <li key={item}>
          {item.split('**').map((part, i) => i % 2 ? <strong key={i}>{part}</strong> : part)}
        </li>
      ))}
    </ul>
  );
}

const highlights: Record<string, [RegExp, string]> = {
  Point: [/(\d+) production failures/, 'production failures diagnosed'],
  Rave: [/(\d+%) revenue growth/, 'revenue growth'],
  Minga: [/(\d+K\+) students/, 'students and teachers served daily'],
  'Atomic47 Labs': [/query speed by (\d+%)/, 'improvement in query speed'],
  Jusaves: [/(\d+M) products/, 'products in the recommendation engine'],
};

function Job({ job }: { job: Experience }) {
  const [pattern, label] = highlights[job.company]!;
  const value = job.bullets.find(bullet => pattern.test(bullet))?.match(pattern)?.[1];
  return (
    <article className={`${s.row} ${job.coop ? s.coop : ''}`}>
      <header className={s.job}>
        <h3>{job.company}{job.coop && <span> Co-op</span>}</h3>
        <p>{job.role}</p>
        <p className={s.date}>{job.date} · <span>{job.location}</span></p>
        <p className={s.tech}>{job.tech.join(', ')}</p>
        {value && <p className={s.metric}><span>{value}</span> {label}</p>}
      </header>
      <Bullets items={job.bullets} />
    </article>
  );
}

export default function Revamp() {
  const { education } = personal;
  const project = projects[0]!;
  return (
    <main className={`${s.root} ${general.variable} ${code.variable}`}>
      <NavDots />
      <header className={s.hero} id="home">
        <h1><Mark text={personal.name} /></h1>
        <p>{`/* ${personal.role} at ${experiences[0]!.company} */`}</p>
        <div className={s.links}>
          {links.map(([label, href, path]) => (
            <a key={label} href={href}>
              <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d={path} />
              </svg>
              {label}
            </a>
          ))}
        </div>
      </header>

      <section id="experience">
        <h2>Experience</h2>
        <div className={s.timeline}>
          {experiences.map(job => <Job job={job} key={job.company} />)}
        </div>
      </section>

      <section id="project">
        <h2>Project</h2>
        <div className={`${s.row} ${s.project}`}>
          <div>
            <h3><a href={project.link}>{project.name} <span aria-hidden="true">↗</span></a></h3>
            <p className={s.date}>{project.date}</p>
            <p className={s.tech}>{project.tech.join(', ')}</p>
          </div>
          {project.bullets && <Bullets items={project.bullets} />}
        </div>
      </section>

      <section id="skills">
        <h2>Skills</h2>
        <dl className={s.skills}>
          {groups.map(([title, items]) => (
            <div className={s.row} key={title}>
              <dt>{title}</dt>
              <dd>{items.map(item => <span key={item}>{item}</span>)}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="education" className={s.education}>
        <h2>Education</h2>
        <div className={s.row}>
          <div>
            <h3>{education.school}</h3>
            <p className={s.date}>Graduated {education.graduated} · <span>{personal.location}</span></p>
          </div>
          <div>
            <p>{education.degree} <span>GPA {education.gpa}</span></p>
            <p>{education.award}. {education.awardDetail}.</p>
          </div>
        </div>
      </section>

      <footer className={s.contact} id="contact">
        <h2><Mark text="Contact" /></h2>
        <a href={`mailto:${personal.email}`}>{personal.email}</a>
        <p>{personal.location}</p>
      </footer>
    </main>
  );
}
