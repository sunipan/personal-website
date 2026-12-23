'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import styles from './switcher.module.css';

const mockups = [
  { slug: 'transit', name: 'Transit map' },
  { slug: 'datasheet', name: 'Datasheet' },
  { slug: 'posters', name: 'Posters' },
  { slug: 'timeline', name: 'Timeline' },
  { slug: 'letter', name: 'Letter' },
  { slug: 'revamp', name: 'Revamp' },
] as const;

const IGNORED_TARGETS = 'input, select, textarea, [contenteditable], [role=slider], [role=tablist]';

function Chevron({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false">
      <path
        d={direction === 'left' ? 'M10 3 5 8l5 5' : 'M6 3l5 5-5 5'}
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Switcher() {
  const pathname = usePathname();
  const router = useRouter();

  const found = mockups.findIndex((m) => pathname.startsWith(`/mockups/${m.slug}`));
  const index = Math.max(found, 0);
  const at = (i: number) => mockups[(i + mockups.length) % mockups.length] ?? mockups[0];
  const current = at(index);
  const prev = at(index - 1);
  const next = at(index + 1);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      if (event.defaultPrevented) return;
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (event.target instanceof Element && event.target.closest(IGNORED_TARGETS)) return;
      const target = event.key === 'ArrowLeft' ? prev : next;
      router.push(`/mockups/${target.slug}`);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [prev, next, router]);

  return (
    <nav className={styles.switcher} aria-label="Mockups">
      <Link
        className={styles.step}
        href={`/mockups/${prev.slug}`}
        aria-label={`Previous mockup: ${prev.name}`}
      >
        <Chevron direction="left" />
      </Link>
      <ol className={styles.numbers}>
        {mockups.map((m, i) => (
          <li key={m.slug}>
            <Link
              className={styles.number}
              href={`/mockups/${m.slug}`}
              aria-label={`${i + 1} ${m.name}`}
              title={m.name}
              aria-current={i === index ? 'page' : undefined}
            >
              {i + 1}
            </Link>
          </li>
        ))}
      </ol>
      <span className={styles.name}>
        {current.name}
        <span className={styles.count}>
          {index + 1}/{mockups.length}
        </span>
      </span>
      <Link
        className={styles.step}
        href={`/mockups/${next.slug}`}
        aria-label={`Next mockup: ${next.name}`}
      >
        <Chevron direction="right" />
      </Link>
    </nav>
  );
}
