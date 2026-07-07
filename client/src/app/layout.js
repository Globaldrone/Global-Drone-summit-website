import { Orbitron, Rajdhani, DM_Sans, Space_Mono } from 'next/font/google';
import './globals.css';

const orbitron = Orbitron({
  subsets: ['latin'],
  variable: '--font-orbitron',
  display: 'swap',
});

const rajdhani = Rajdhani({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-rajdhani',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
  display: 'swap',
});

export const metadata = {
  title: 'Global Drone Summit 2026 | Shaping the Future of Autonomous Aviation',
  description:
    'A global platform bringing together governments, defense organizations, startups, researchers, academia, investors, innovators, and industry leaders to shape the next generation of drone technology.',
  keywords: [
    'drone summit',
    'autonomous aviation',
    'UAV conference',
    'defense technology',
    'AI drones',
    'aerospace',
    'robotics',
    'global innovation',
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${rajdhani.variable} ${dmSans.variable} ${spaceMono.variable}`}
    >
      <body className="bg-midnight-black text-white font-dm-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
