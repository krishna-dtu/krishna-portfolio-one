import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { profile } from '@/data/profile';
import { SiteShell } from '@/components/SiteShell';
import './globals.css';
import './controls.css';

const sans = localFont({
  src: '../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2',
  weight: '100 900',
  display: 'swap',
  variable: '--sans',
});
const serif = localFont({
  src: [
    { path: './fonts/Fraunces_400Regular.woff', weight: '400', style: 'normal' },
    { path: './fonts/Fraunces_400Regular_Italic.woff', weight: '400', style: 'italic' },
  ],
  variable: '--serif',
  display: 'swap',
});
const hand = localFont({
  src: './fonts/Caveat_700Bold.woff',
  weight: '700',
  variable: '--hand',
  display: 'swap',
});
export const metadata: Metadata = {
  title: { default: profile.name + ' — ' + profile.field, template: '%s — ' + profile.name },
  description:
    'I’m Krishna Joshi, a computer science student at Delhi Technological University. Here’s what I’ve been building with C++, Python and TypeScript.',
  icons: { icon: '/mark.svg' },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={[sans, serif, hand].map((f) => f.variable).join(' ')}
      data-scroll-behavior="smooth"
    >
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
