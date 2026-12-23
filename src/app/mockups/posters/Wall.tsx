'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import styles from './design.module.css';

type Stop = { id: string; label: string; company?: string };

export default function Wall({ stops, children }: { stops: Stop[]; children: ReactNode }) {
  const wall = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState('cover');

  useEffect(() => {
    const track = wall.current!;
    const desktop = window.matchMedia('(min-width: 1024px)');

    function update() {
      const panel = document.elementFromPoint(innerWidth / 2, innerHeight / 2)?.closest('section');
      if (panel && track.contains(panel)) setActive(panel.id);
    }

    function alignWidePoster(event: FocusEvent) {
      const panel = event.target;
      if (panel instanceof HTMLElement && panel.matches(':focus-visible') && panel.parentElement === track && panel.offsetWidth > track.clientWidth) {
        requestAnimationFrame(() => panel.scrollIntoView({ inline: 'start', block: 'nearest' }));
      }
    }

    function wheel(event: WheelEvent) {
      if (!desktop.matches || event.ctrlKey || event.shiftKey || event.defaultPrevented) return;
      if (Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? track.clientWidth : 1;
      const start = track.scrollLeft;
      track.scrollBy({ left: event.deltaY * unit, behavior: 'instant' });
      if (track.scrollLeft !== start) event.preventDefault();
    }

    function keys(event: KeyboardEvent) {
      if (!desktop.matches || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.target !== document.body && !track.parentElement?.contains(event.target as Node)) return;
      let left;
      switch (event.key) {
        case 'Home':
          left = 0;
          break;
        case 'End':
          left = track.scrollWidth - track.clientWidth;
          break;
        case 'PageUp':
        case 'PageDown': {
          const page = track.scrollLeft / track.clientWidth;
          left = (event.key === 'PageUp' ? Math.ceil(page) - 1 : Math.floor(page) + 1) * track.clientWidth;
          break;
        }
        default:
          return;
      }
      event.preventDefault();
      track.scrollTo({ left });
    }

    update();
    track.addEventListener('scroll', update);
    track.addEventListener('focusin', alignWidePoster);
    window.addEventListener('scroll', update);
    window.addEventListener('resize', update);
    window.addEventListener('wheel', wheel, { passive: false });
    window.addEventListener('keydown', keys);
    return () => {
      track.removeEventListener('scroll', update);
      track.removeEventListener('focusin', alignWidePoster);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('wheel', wheel);
      window.removeEventListener('keydown', keys);
    };
  }, []);

  return (
    <>
      <nav className={`${styles.strip} ${styles[active]}`} aria-label="Posters">
        {stops.map(({ id, label, company }) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}
            aria-label={company ? `${label}, ${company}` : label}>
            {label}{company && <span>{company}</span>}
          </a>
        ))}
      </nav>
      <div ref={wall} className={styles.wall}>
        {children}
      </div>
    </>
  );
}
