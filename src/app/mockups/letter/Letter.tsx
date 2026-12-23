'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import styles from './design.module.css';

const coops = ['minga', 'atomic47', 'jusaves'];
const ids = ['point', 'rave', 'ubc', 'co-ops', ...coops, 'riftr', 'skills'];
const Folds = createContext<{ open: string[]; toggle: (id: string) => void } | null>(null);

export function Letter({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState<string[]>([]);
  const all = open.length === ids.length;

  useEffect(() => {
    function reveal() {
      const id = window.location.hash.slice(1);
      if (!ids.includes(id)) return;
      setOpen(coops.includes(id) ? ['co-ops', id] : [id]);
    }
    const frame = requestAnimationFrame(reveal);
    window.addEventListener('hashchange', reveal);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('hashchange', reveal);
    };
  }, []);

  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (open.includes(id)) document.getElementById(id)?.scrollIntoView({ block: 'center' });
  }, [open]);

  function change(next: string[]) {
    if (ids.includes(location.hash.slice(1))) {
      history.replaceState(history.state, '', location.pathname + location.search);
    }
    setOpen(next);
  }

  function toggle(id: string) {
    change(open.includes(id)
      ? open.filter(key => key !== id && !(id === 'co-ops' && coops.includes(key)))
      : [...open, id]);
  }

  return (
    <Folds.Provider value={{ open, toggle }}>
      <button className={styles.all} aria-controls="letter" onClick={() => change(all ? [] : ids)}>
        {all ? 'Fold it back' : 'Unfold everything'}
      </button>
      <article id="letter" className={styles.letter}>{children}</article>
    </Folds.Provider>
  );
}

type PhraseProps = { id: string; label: string; suffix?: string; children?: ReactNode };

export function Phrase({ id, label, suffix, children }: PhraseProps) {
  const { open, toggle } = useContext(Folds)!;
  const expanded = open.includes(id);
  const controls = [children && `${id}-text`, id !== 'co-ops' && `${id}-detail`];
  return (
    <>
      <span className={styles.phrase}>
        <button
          id={id}
          aria-expanded={expanded}
          aria-controls={controls.filter(Boolean).join(' ')}
          onClick={() => toggle(id)}
        >
          <span>{label}<sup aria-hidden="true">{expanded ? '−' : '+'}</sup></span>
        </button>{suffix}
      </span>
      {children && <span className={styles.note} id={`${id}-text`} data-open={expanded}>{children}</span>}
    </>
  );
}

export function Detail({ id, children }: { id: string; children: ReactNode }) {
  const { open } = useContext(Folds)!;
  return (
    <div id={`${id}-detail`} className={styles.detail} data-open={open.includes(id)}>
      <div><div className={styles.record}>{children}</div></div>
    </div>
  );
}
