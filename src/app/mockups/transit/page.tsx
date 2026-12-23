import { Overpass } from 'next/font/google';
import { experiences, personal, projects, skills } from '@/data/portfolio';
import styles from './design.module.css';

const overpass = Overpass({ subsets: ['latin'], variable: '--overpass' });
export const metadata = { title: 'Career map' };

const { education } = personal;
const [point, rave, minga, atomic, jusaves] = experiences;
const [project] = projects;
const lines = [
  {
    code: 'B', name: 'Backend & Data',
    wide: 'M0 145 H198 Q215 145 227 157 L348 278 Q360 290 377 290 H605 Q622 290 634 278 L760 152 Q772 140 789 140 H1000',
    branch: 'M123 454 H179 Q196 454 208 442 L348 302 Q360 290 377 290 H605 Q622 290 634 302 L702 370 Q714 382 714 399 V521 Q714 538 702 550 L664 588 Q652 600 635 600 H0',
    tall: 'M39 30 V65 Q39 73 47 81 L75 109 Q83 117 83 125 V211 Q83 219 75 227 L47 255 Q39 263 39 271 V370 Q39 378 47 386 L75 414 Q83 422 83 430 V540',
  },
  {
    code: 'W', name: 'Web',
    wide: 'M123 478 H189 Q206 478 218 466 L358 326 Q370 314 387 314 H595 Q612 314 624 326 L678 380 Q690 392 690 409 V511 Q690 528 678 540 L654 564 Q642 576 625 576 H0',
    tall: 'M27 30 V139 Q27 147 35 155 L63 183 Q71 191 71 199 V206 Q71 214 63 222 L35 250 Q27 258 27 266 V375 Q27 383 35 391 L63 419 Q71 427 71 435 V447 Q71 455 63 463 L35 491 Q27 499 27 507 V540',
  },
  {
    code: 'M', name: 'Mobile',
    wide: 'M123 502 H199 Q216 502 228 490 L368 350 Q380 338 397 338 H501 Q518 338 530 350 L590 410 Q602 422 619 422 H753 Q770 422 782 410 L850 342 Q862 330 879 330 H1000',
    tall: 'M15 30 V144 Q15 152 23 160 L51 188 Q59 196 59 204 V323 Q59 331 67 339 L95 367 Q103 375 103 383 V540',
  },
];

const stations = [
  { id: 'point', name: point.company, service: 'B', wide: [828, 140, 0, 64], tall: [83, 507], ...point },
  { id: 'riftr', service: 'BW', wide: [487, 576, 0, -38], tall: [71, 439],
    role: 'Personal project', ...project },
  { id: 'rave', name: rave.company, service: 'M', wide: [902, 330, 0, -35], tall: [59, 323], ...rave },
  { id: 'minga', name: minga.company, service: 'BW', wide: [690, 501, 105, 12], tall: [27, 267], ...minga },
  { id: 'atomic', name: atomic.company, service: 'BWM', wide: [478, 290, 0, -37], tall: [59, 202], ...atomic },
  { id: 'jusaves', name: jusaves.company, service: 'B', wide: [158, 145, 0, -37], tall: [83, 126], ...jusaves },
  { id: 'ubc', name: 'UBC', service: 'BWM', wide: [123, 454, 0, -37], tall: [15, 30],
    date: `Graduated ${education.graduated}`, role: education.school, location: personal.location },
] as const;

const groups = [
  ['Languages', skills.languages],
  ['Backend & data', skills.backendData],
  ['Frontend & mobile', skills.frontendMobile],
  ['Cloud & engineering', skills.cloudEngineering],
] as const;

function Arrow({ up = false }: { up?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="3">
      <path d="M12 2V21M3 12L12 21L21 12" transform={up ? 'rotate(180 12 12)' : undefined} />
    </svg>
  );
}

function Links({ address = false }: { address?: boolean }) {
  return (
    <nav className={styles.links} aria-label={address ? 'Contact' : 'Profiles and resume'}>
      <a href={`mailto:${personal.email}`}>{address ? personal.email : 'Email'}</a>
      <a href={personal.linkedin}>LinkedIn</a>
      <a href={personal.github}>GitHub</a>
      <a href={personal.resumeUrl}>Resume <Arrow up /></a>
    </nav>
  );
}

function Diagram({ tall = false }: { tall?: boolean }) {
  const radius = tall ? 9 : 17;
  return (
    <svg viewBox={tall ? '0 0 350 540' : '0 0 1000 646'} className={tall ? styles.tall : styles.wide}
      role="group" aria-label="Choose a station to read about it">
      {lines.map(({ code, wide, tall: vertical, branch }) => (
        <g key={code} data-line={code} aria-hidden="true">
          {!tall && code === 'M' && <path d="M635 422 H745" className={styles.bridge} />}
          {tall && code === 'M' && <path d="M59 214 V257" className={styles.bridge} />}
          <path className={styles.track} pathLength="1" d={tall ? vertical : wide} />
          {!tall && branch && <path className={styles.track} pathLength="1" d={branch} />}
        </g>
      ))}
      {(tall ? stations.toReversed() : stations).map(({ id, name, service, wide, tall: vertical, date }) => {
        const [x, y] = tall ? vertical : wide;
        const span = (service.length - 1) * (tall ? 12 : 24);
        const horizontal = tall || id === 'minga';
        const labelX = tall ? 135 - x : wide[2];
        const names = lines.filter(line => service.includes(line.code)).map(line => line.name);
        return (
          <a key={id} href={`#${id}`} className={styles.station} data-service={service}
            aria-label={`${name}, ${date}. ${names.join(', ')}`} style={{ transform: `translate(${x}px, ${y}px)` }}>
            <rect x={-radius} y={-radius} rx={radius} width={2 * radius + (horizontal ? span : 0)}
              height={2 * radius + (horizontal ? 0 : span)} className={styles.node} />
            <rect x="-22" y={tall ? -22 : -36} width={tall ? 360 - x : 44 + (horizontal ? span : 0)}
              height={tall ? 44 : 72 + (horizontal ? 0 : span)} fill="transparent" />
            <text x={labelX} y={tall ? 0 : wide[3]} textAnchor={tall ? 'start' : 'middle'}>{name}</text>
            {tall && <text x={labelX} y="19" className={styles.detail}>{date}</text>}
            {tall && id === 'point' && (
              <g className={styles.here} transform={`translate(${labelX + 68} -17)`}>
                <rect width="105" height="22" />
                <text x="52.5" y="16" textAnchor="middle">You are here</text>
              </g>
            )}
            {id === 'point' && !tall && (
              <g className={styles.here}>
                <path d="M-103 -112 H103 V-56 H13 L0 -43 L-13 -56 H-103 Z" />
                <text y="-74" textAnchor="middle">You are here</text>
              </g>
            )}
          </a>
        );
      })}
    </svg>
  );
}

function Terms({ items }: { items: string[] }) {
  return (
    <ul className={styles.terms}>
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>
  );
}

function StationSign({ station, docked = false }: { station: typeof stations[number]; docked?: boolean }) {
  return (
    <article className={styles.sign} id={docked ? station.id : undefined} tabIndex={docked ? -1 : undefined}>
      <header className={styles.summary}>
        <h3>{station.name}</h3>
        <div className={styles.codes}>
          {lines.filter(line => station.service.includes(line.code)).map(line => (
            <span key={line.code} data-line={line.code} title={line.name}>{line.code}</span>
          ))}
        </div>
        <p>{station.role}{'coop' in station && station.coop && ' (Co-op)'}</p>
        <p>{station.date}{'location' in station && ` / ${station.location}`}</p>
        {'link' in station && <a href={station.link}>Visit {station.name} <Arrow up /></a>}
      </header>
      <div className={styles.notes}>
        {'tech' in station ? (
          <>
            <div className={styles.tech}><Terms items={station.tech} /></div>
            <ul className={styles.bullets}>
              {station.bullets?.map(bullet => (
                <li key={bullet}>
                  {bullet.split('**').map((part, index) => index % 2 ? <strong key={index}>{part}</strong> : part)}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <p className={styles.tech}>{education.degree}</p>
            <p>GPA: {education.gpa}</p>
            <p><strong>{education.award}</strong><br />{education.awardDetail}</p>
          </>
        )}
      </div>
      <a className={styles.back} href="#map"><Arrow up /> Map</a>
    </article>
  );
}

export default function Transit() {
  return (
    <div className={`${overpass.variable} ${styles.root}`} id="map">
      <header className={styles.mast}>
        <h1>{personal.name}</h1>
        <p>{personal.role}<span>{personal.location}</span></p>
        <Links />
      </header>
      <main>
        <section className={styles.network} aria-label="Career map">
          <div className={styles.map}>
            <fieldset className={styles.filters} aria-label="Highlight a line">
              <label><input type="radio" name="line" value="all" defaultChecked />All lines</label>
              {lines.map(({ code, name }) => (
                <label key={code} data-line={code}>
                  <input type="radio" name="line" value={code} />
                  <span aria-hidden="true">{code}</span>{name}
                </label>
              ))}
            </fieldset>
            <Diagram />
            <Diagram tall />
            <div className={styles.help}>
              <p>Choose a station for details.</p>
              <a href="#stops">All stops <Arrow /></a>
              <a href="#skills">System legend <Arrow /></a>
              <a href="#exit">Way out <Arrow /></a>
            </div>
          </div>
          <div className={styles.dock}>
            <h2>Station details</h2>
            {stations.map(station => <StationSign key={station.id} station={station} docked />)}
          </div>
        </section>
        <section id="stops" className={styles.bands}>
          <h2>All stops</h2>
          {stations.map(station => <StationSign key={station.id} station={station} />)}
        </section>
        <section id="skills" className={styles.legend}>
          <h2>System legend</h2>
          <dl>
            {groups.map(([name, items]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd><Terms items={items} /></dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <footer className={styles.exit} id="exit">
        <h2>Way out <Arrow up /></h2>
        <Links address />
        <a className={styles.back} href="#map"><Arrow up /> Map</a>
      </footer>
    </div>
  );
}
