import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Howard Ding | Electrical Engineering & Embedded Systems',
  description: 'Howard Ding is an Electrical Engineering student at the University of Waterloo, building embedded systems, custom PCBs, and robotics firmware. Explore selected projects and experience.',
  icons: { icon: '/favicon.svg' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
