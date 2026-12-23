'use client';

import { createContext, useContext, useRef, useState, type ReactNode } from 'react';
import styles from './design.module.css';

type Pin = {
  name: string;
  links: { id: string; text: string }[];
};

export const PinContext = createContext<{
  active: Pin | null;
  setActive: (pin: Pin | null) => void;
} | null>(null);

export function PinProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<Pin | null>(null);
  return <PinContext value={{ active, setActive }}>{children}</PinContext>;
}

function position(index: number) {
  if (index < 5) return { side: 'left', x: 119, y: 90 + 36 * index, angle: 0 };
  if (index < 7) return { side: 'bottom', x: index === 5 ? 161 : 239, y: 272, angle: -90 };
  if (index < 12) return { side: 'right', x: 281, y: 234 - 36 * (index - 7), angle: 180 };
  return { side: 'top', x: index === 12 ? 239 : 161, y: 52, angle: 90 };
}

export default function Pinout({ pins }: { pins: Pin[] }) {
  const { active, setActive } = useContext(PinContext)!;
  const firstLink = useRef<HTMLAnchorElement>(null);

  return (
    <figure className={styles.pinout} id="pinout">
      <div
        className={styles.package}
        role="group"
        aria-label="Pin configuration, top view"
        onMouseLeave={(event) => {
          if (!event.currentTarget.contains(document.activeElement)) setActive(null);
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setActive(null);
        }}
      >
        <svg viewBox="0 0 400 324" aria-hidden="true" fill="white" stroke="currentColor" strokeWidth="1.5">
          <defs>
            <g id="terminal">
              <path d="M0 -8 H-12 L-15 -6 H-25 V6 H-15 L-12 8 H0Z" />
              <path d="M-20 -6V6 M-9 -8V8" strokeWidth="1" />
            </g>
            <pattern id="bevel" width="4" height="4" patternUnits="userSpaceOnUse">
              <path d="M0 4L4 0" strokeWidth="0.9" />
            </pattern>
          </defs>
          {pins.map((pin, index) => {
            const { x, y, angle } = position(index);
            return <use key={pin.name} href="#terminal" transform={`translate(${x} ${y}) rotate(${angle})`} fill={active === pin ? 'currentColor' : 'white'} />;
          })}
          <path d="M119 64L131 52H187A13 13 0 0 0 213 52H281V272H119Z" fill="url(#bevel)" strokeWidth="2" />
          <path d="M125 67L134 58H182A19 19 0 0 0 218 58H275V266H125Z" />
          <circle cx="137" cy="70" r="4" fill="currentColor" />
          <path d="M104 69H114L109 78Z" fill="currentColor" />
        </svg>
        {pins.map((pin, index) => {
          const { side, x, y } = position(index);
          return (
            <button
              type="button"
              key={pin.name}
              className={styles.pin}
              data-side={side}
              data-active={active === pin}
              style={{ left: `${x / 4}%`, top: `${(y / 324) * 100}%` }}
              aria-label={`Pin ${index + 1}, ${pin.name}. Show cross-references`}
              onPointerEnter={(event) => {
                if (!event.currentTarget.parentElement?.querySelector('a:focus')) setActive(pin);
              }}
              onFocus={() => setActive(pin)}
              onClick={() => {
                setActive(pin);
                firstLink.current?.focus();
              }}
            >
              {pin.name}<span>{index + 1}</span>
            </button>
          );
        })}
        <div className={styles.marking}>
          <div className={styles.part} hidden={!!active}>SU14<small>TOP VIEW</small></div>
          <div aria-live="polite">
            {active?.links.map(({ id, text }, i) => (
              <a key={id} ref={i === 0 ? firstLink : null} href={`#${id}`}>{text}</a>
            ))}
          </div>
        </div>
      </div>
      <figcaption><b>Figure 1.</b> Pin configuration</figcaption>
      <p className={styles.instruction}>Select a pin to see where it was used.</p>
    </figure>
  );
}
