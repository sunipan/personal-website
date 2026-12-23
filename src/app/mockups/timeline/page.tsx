import type { Metadata } from 'next';
import { M_PLUS_Rounded_1c } from 'next/font/google';
import { connection } from 'next/server';
import { personal } from '@/data/portfolio';
import Editor from './Editor';
import styles from './design.module.css';

const rounded = M_PLUS_Rounded_1c({
  subsets: ['latin'],
  weight: ['500', '700', '800'],
  variable: '--timeline-font',
});

export const metadata: Metadata = { title: 'Career timeline' };

function Contact() {
  return (
    <nav className={styles.links} aria-label="Contact and resume">
      <a href={`mailto:${personal.email}`}>Email</a>
      <a href={personal.linkedin}>LinkedIn</a>
      <a href={personal.github}>GitHub</a>
      <a href={personal.resumeUrl}>
        Resume
        <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <path d="M3 13 13 3M4 3h9v9" />
        </svg>
      </a>
    </nav>
  );
}

export default async function TimelinePage() {
  await connection();
  const now = new Date();
  return (
    <div className={`${styles.root} ${rounded.variable}`}>
      <header className={styles.header}>
        <svg width="29" height="26" viewBox="0 0 29 26" fill="none" strokeWidth="6" aria-hidden="true">
          <path d="M0 4h17m2 0h10" stroke="#563562" />
          <path d="M9 13h17" stroke="#a35787" />
          <path d="M0 22h13" stroke="#846c9e" />
        </svg>
        <h1>{personal.name}</h1>
        <p>{personal.role}</p>
        <Contact />
      </header>
      <Editor now={now.getUTCFullYear() * 12 + now.getUTCMonth()} />
      <footer className={styles.footer}><Contact /></footer>
    </div>
  );
}
