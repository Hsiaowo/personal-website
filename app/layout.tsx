import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Howard Ding — Firmware & Embedded Systems',
  description: 'Electrical Engineering at Waterloo. Explore Howard Ding’s STM32 firmware, sensor integration, PCB design, and field testing work. Available May–August 2027.',
  icons: { icon: '/favicon.svg' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
