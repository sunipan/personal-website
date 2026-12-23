import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Switcher } from './Switcher';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function MockupsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <Switcher />
    </>
  );
}
