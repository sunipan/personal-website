'use client';

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { experiences, personal, projects, skills } from '@/data/portfolio';
import styles from './design.module.css';

const { education } = personal;
const project = projects[0]!;
const firstYear = Number(education.award.match(/\d{4}/)?.[0]);
const origin = firstYear * 12;
const tracks = ['Work', 'Projects', 'Education'] as const;
type Track = (typeof tracks)[number];
type Clip = {
  track: Track;
  title: string;
  start: number;
  until?: number;
  date?: string;
  role?: string;
  location?: string;
  link?: string;
  tech: string[];
  bullets?: string[];
};

function month(date: string) {
  return Number(date.slice(0, 4)) * 12 + Number(date.slice(5)) - 1 - origin;
}

const work: Clip[] = experiences.map((job, index) => ({
  ...job,
  track: 'Work',
  title: job.company,
  role: job.coop ? `${job.role} (Co-op)` : job.role,
  start: month(job.start),
  until: job.end ? month(job.end) + (experiences[index - 1]?.start === job.end ? 0 : 1) : undefined,
}));
const scholarship: Clip = {
  track: 'Education',
  title: education.school,
  start: 0,
  until: (Number(education.graduated) + 1) * 12 - origin,
  tech: [],
};
const clips: Clip[] = [scholarship, ...work, {
  ...project,
  track: 'Projects' as const,
  title: project.name,
  start: Number(project.date?.slice(0, 4)) * 12 - origin,
}].sort((a, b) => a.start - b.start);

const groups = [
  ['Languages', skills.languages],
  ['Backend & data', skills.backendData],
  ['Frontend & mobile', skills.frontendMobile],
  ['Cloud & engineering', skills.cloudEngineering],
] as const;

function bold(text: string) {
  return text.split('**').map((part, i) => i % 2 ? <strong key={i}>{part}</strong> : part);
}

function Education() {
  return (
    <div className={styles.education}>
      <p>{education.degree}</p>
      <p>Graduated {education.graduated} · {personal.location} · GPA {education.gpa}</p>
      <h3>{education.award}</h3>
      <p>{bold(education.awardDetail)}</p>
    </div>
  );
}

function Viewer({ clip }: { clip: Clip }) {
  return (
    <article className={styles.viewer} aria-labelledby={`clip-${clip.start}`} tabIndex={0}>
      <div>
        <div className={styles.caption}>
          <h2 id={`clip-${clip.start}`} data-track={clip.track}>
            {clip.link ? <a href={clip.link}>{clip.title} ↗</a> : clip.title}
          </h2>
          {clip !== scholarship && (
            <div>
              {clip.role && <p>{clip.role}</p>}
              <p>{clip.date}{clip.location && ` · ${clip.location}`}</p>
            </div>
          )}
        </div>
        {clip === scholarship ? <Education /> : (
          <ul>{clip.bullets?.map(text => <li key={text}>{bold(text)}</li>)}</ul>
        )}
      </div>
    </article>
  );
}

function Inspector({ clip }: { clip: Clip }) {
  return (
    <aside className={styles.inspector} aria-label="Clip inspector" tabIndex={0}>
      {clip.tech.length > 0 && (
        <div className={styles.used}>
          <h2>{clip.link ? 'Built with' : `Used at ${clip.title}`}</h2>
          <p>{clip.tech.join(' · ')}</p>
        </div>
      )}
      <div className={styles.skills}>
        <h2>Skills</h2>
        {groups.map(([label, list]) => (
          <section key={label}>
            <h3>{label}</h3>
            <ul>{list.map(skill => (
              <li key={skill}>{clip.tech.includes(skill) ? <mark>{skill}</mark> : skill}</li>
            ))}</ul>
          </section>
        ))}
      </div>
    </aside>
  );
}

const icons = {
  Work: 'M3 7h18v13H3z M8 7V4h8v3 M3 12q9 3 18 0 M12 12v3',
  Projects: 'M8 6l-6 6 6 6m8-12 6 6-6 6M14 4l-4 16',
  Education: 'M1 9l11-5 11 5-11 5z M6 12v5q6 5 12 0v-5 M22 10v7',
};
const months = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric' });

export default function Editor({ now }: { now: number }) {
  const duration = now - origin + 1;
  const [index, setIndex] = useState(duration - 1);
  const [track, setTrack] = useState<Track>('Work');
  const [playing, setPlaying] = useState(false);
  const position = useRef(duration);
  const head = useRef<HTMLSpanElement>(null);
  const timeline = useRef<HTMLElement>(null);
  const date = months.format(new Date(firstYear, index));
  const contains = (clip: Clip) => clip.start <= index && index < (clip.until ?? duration);
  const preferred = clips.find(clip => clip.track === track && contains(clip));
  const active = preferred ?? work.find(contains) ?? scholarship;

  const seek = useCallback((value: number) => {
    position.current = Math.max(0, Math.min(duration, value));
    if (head.current) head.current.style.left = `${position.current / duration * 100}%`;
    setIndex(Math.min(Math.floor(position.current), duration - 1));
  }, [duration]);

  function revealViewer() {
    const editor = timeline.current?.parentElement;
    if (editor && editor.getBoundingClientRect().top < 0) {
      editor.scrollIntoView({ behavior: 'instant' });
    }
  }

  function select(clip: Clip, value: number) {
    setPlaying(false);
    setTrack(clip.track);
    seek(value);
    revealViewer();
  }

  function step(direction: number) {
    const shown = contains(active);
    const current = shown ? clips.indexOf(active) : clips.findLastIndex(clip => clip.start <= index);
    const offset = !shown && current > 0 && direction < 0 ? 0 : direction;
    const next = clips[(current + offset + clips.length) % clips.length]!;
    select(next, next.start + 0.5);
  }

  function scrub(event: PointerEvent<HTMLDivElement>) {
    const ruler = event.currentTarget;
    if (event.type === 'pointerdown') {
      if (!event.isPrimary || event.button !== 0) return;
      ruler.setPointerCapture(event.pointerId);
      ruler.focus({ preventScroll: true });
      setPlaying(false);
      revealViewer();
    }
    if (!ruler.hasPointerCapture(event.pointerId)) return;
    const { left, width } = ruler.getBoundingClientRect();
    if (track === 'Education' && event.type === 'pointerdown') setTrack('Work');
    seek((event.clientX - left) / width * duration);
  }

  function keyDown(event: KeyboardEvent<HTMLDivElement>) {
    switch (event.key) {
      case 'ArrowLeft': case 'ArrowDown': seek(index - 0.5); break;
      case 'ArrowRight': case 'ArrowUp': seek(index + 1.5); break;
      case 'Home': seek(0); break;
      case 'End': seek(duration); break;
      case 'PageUp': step(1); break;
      case 'PageDown': step(-1); break;
      default: return;
    }
    if (track === 'Education' && !event.key.startsWith('Page')) setTrack('Work');
    event.preventDefault();
    setPlaying(false);
    revealViewer();
  }

  useEffect(() => {
    function space(event: globalThis.KeyboardEvent) {
      if (event.code !== 'Space' || event.defaultPrevented || event.repeat || event.altKey || event.metaKey || event.ctrlKey) return;
      if (event.target instanceof Element && event.target.closest('button,a,input,select,textarea,[contenteditable]')) return;
      event.preventDefault();
      setPlaying(value => !value);
    }
    document.addEventListener('keydown', space);
    return () => document.removeEventListener('keydown', space);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const restart = position.current === duration;
    const start = restart ? 0 : position.current;
    const time = performance.now();
    let frame: number;
    function tick(timestamp: number) {
      const value = start + Math.max(0, timestamp - time) * duration / 20000;
      seek(value);
      if (value < duration) frame = requestAnimationFrame(tick);
      else setPlaying(false);
    }
    frame = requestAnimationFrame(timestamp => {
      setTrack(current => restart || current === 'Education' ? 'Work' : current);
      tick(timestamp);
    });
    return () => cancelAnimationFrame(frame);
  }, [playing, duration, seek]);

  return (
    <main className={styles.editor}>
      <section className={styles.timeline} ref={timeline} aria-label="Career timeline">
        <div className={styles.lanes}>
          <div className={styles.labels}>
            <h2>Timeline</h2>
            {tracks.map(name => (
              <div key={name}>
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" fill="none" aria-hidden="true"><path d={icons[name]} /></svg>
                <span>{name}</span>
              </div>
            ))}
          </div>
          <div className={styles.sequence}>
            <div role="slider" aria-label="Career playhead" aria-valuemin={0} aria-valuemax={duration - 1} aria-valuenow={index}
              aria-valuetext={`${date}, ${active.title}`} tabIndex={0} className={styles.ruler}
              onKeyDown={keyDown} onPointerDown={scrub} onPointerMove={scrub}>
              {Array.from({ length: duration }, (_, i) => (
                <span className={styles.tick} key={i}>{i % 12 === 0 && <b>{firstYear + i / 12}</b>}</span>
              ))}
              <span className={styles.head} ref={head} />
            </div>
            {tracks.map(name => (
              <div key={name} className={styles.track} role="group" aria-label={name}>
                {clips.filter(clip => clip.track === name).map(clip => {
                  const end = clip.until ?? duration;
                  const label = clip === scholarship ? education.award : `${clip.title}, ${clip.date}`;
                  return (
                    <button key={clip.title} aria-label={label} title={label} aria-pressed={active === clip}
                      className={styles.clip} data-track={name}
                      style={{ left: `${clip.start / duration * 100}%`, width: `${(end - clip.start) / duration * 100}%` }}
                      onClick={event => {
                        const { left, width } = event.currentTarget.getBoundingClientRect();
                        const fraction = event.detail === 0 ? 0.5 : Math.min(0.999, Math.max(0, (event.clientX - left) / width));
                        select(clip, clip.start + (end - clip.start) * fraction);
                      }}>
                      <span className={styles.clipName}>{clip === scholarship ? education.award : clip.title}</span>
                      <span className={styles.short}>{clip === scholarship ? 'Scholarship' : clip.title.split(' ')[0]}</span>
                      {clip === scholarship && <span className={styles.marker}>Graduated {education.graduated}</span>}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
        <div className={styles.transport}>
          <button aria-label="Previous clip" title="Previous clip" onClick={() => step(-1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h3v16H4zm16 0L8 12l12 8z" /></svg>
          </button>
          <button aria-label={playing ? 'Pause' : 'Play'} title={playing ? 'Pause' : 'Play'} onClick={() => { revealViewer(); setPlaying(value => !value); }}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={playing ? 'M5 3h5v18H5zm9 0h5v18h-5z' : 'M5 2v20l16-10z'} /></svg>
          </button>
          <button aria-label="Next clip" title="Next clip" onClick={() => step(1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 4h3v16h-3zM4 4v16l12-8z" /></svg>
          </button>
          <time>{date}</time>
          <span className={styles.hint}>Drag the playhead or press <kbd>Space</kbd> to {playing ? 'pause' : 'play'}</span>
        </div>
      </section>
      <div className={styles.monitor}>
        <div className={styles.announcement} role="status">{active.track}: {active.title}</div>
        <Viewer key={active.title} clip={active} />
        <noscript>
          {clips.filter(clip => clip !== active && clip !== scholarship).map(clip => (
            <Viewer key={clip.title} clip={clip} />
          ))}
        </noscript>
        <Inspector clip={active} />
        {active !== scholarship && <section className={styles.mobileEducation}><h2>{education.school}</h2><Education /></section>}
      </div>
    </main>
  );
}
