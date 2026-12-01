import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Howard Ding — FPGA Design, Firmware & Machine Learning',
  description: 'Howard Ding studies Electrical Engineering at Waterloo. Explore his Verilog motion controller, embedded sensing, neural networks, and flight software work.',
  icons: { icon: '/favicon.svg' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
