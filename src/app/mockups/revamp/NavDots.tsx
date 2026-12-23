'use client';

import { useEffect, useState } from 'react';
import s from './design.module.css';

const sections = ['Home', 'Experience', 'Project', 'Skills', 'Education', 'Contact'];

export function NavDots() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const targets = sections.map(name => document.getElementById(name.toLowerCase())!);
    function update() {
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      let index = targets.length - 1;
      if (!bottom) {
        while (index > 0) {
          const section = targets[index]!;
          const margin = parseFloat(getComputedStyle(section).scrollMarginTop);
          if (section.getBoundingClientRect().top <= margin + 64) break;
          index--;
        }
      }
      setActive(index);
    }
    const frame = requestAnimationFrame(update);
    window.addEventListener('scroll', update);
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <nav aria-label="Sections" className={s.dots}>
      {sections.map((label, index) => (
        <a href={`#${label.toLowerCase()}`} key={label} aria-current={index === active ? 'location' : undefined}>
          {label}
        </a>
      ))}
    </nav>
  );
}
