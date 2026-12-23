'use client';

import { useContext, useEffect, useState } from 'react';
import { PinContext } from './Pinout';
import styles from './design.module.css';

type Entry = { id: string; number: string; name: string; page: number };

export default function Contents({ entries }: { entries: Entry[] }) {
  const [current, setCurrent] = useState(entries[0]?.id);
  const { active } = useContext(PinContext)!;

  useEffect(() => {
    const sections = entries.map(({ id }) => document.getElementById(id)!);
    function trackPage() {
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      const section = bottom
        ? sections.find((el) => `#${el.id}` === location.hash && el.getBoundingClientRect().top >= 0) ?? sections.at(-1)
        : sections.findLast((el) => el.getBoundingClientRect().top <= 48);
      setCurrent(section?.id ?? entries[0]?.id);
    }
    const frame = requestAnimationFrame(trackPage);
    window.addEventListener('scroll', trackPage);
    window.addEventListener('resize', trackPage);
    window.addEventListener('hashchange', trackPage);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', trackPage);
      window.removeEventListener('resize', trackPage);
      window.removeEventListener('hashchange', trackPage);
    };
  }, [entries]);

  return (
    <nav className={styles.rail} id="contents" aria-label="Contents" tabIndex={-1}>
      <div className={styles.indexTitle}>Contents <span>Page</span></div>
      {entries.map(({ id, number, name, page }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={id === current ? 'location' : undefined}
          data-match={active?.links.some((link) => link.id === id)}
        >
          <span>{number}</span>{name}<i /><span>{page}</span>
        </a>
      ))}
      <a className={styles.return} href="#part">Back to top</a>
    </nav>
  );
}
