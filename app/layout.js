import { Alexandria, Anton } from 'next/font/google';
import './globals.css';
import './sections.css';

const alexandria = Alexandria({
  subsets: ['arabic', 'latin'],
  display: 'swap',
  variable: '--font-main',
});

const anton = Anton({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-display',
});

const title = 'زيدون الزبيدي | Zaidoon Al-Zubaidi — Full-Stack & Flutter Developer';
const description =
  'مطوّر تطبيقات موبايل ومنصات ويب — Flutter, Node.js, React, MySQL. متاح لمشاريع فريلانس عن بُعد. Freelance Full-Stack & Flutter Developer building mobile apps, web platforms and APIs.';

export const metadata = {
  title,
  description,
  icons: {
    icon: '/site-icon.svg',
    shortcut: '/site-icon.svg',
    apple: '/brand/avatar.webp',
  },
  openGraph: {
    title,
    description,
    type: 'website',
    images: [{ url: '/brand/og-banner.jpg', width: 2172, height: 724 }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/brand/og-banner.jpg'],
  },
};

export const viewport = {
  themeColor: '#0a0b5c',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" className={`${alexandria.variable} ${anton.variable}`}>
      <body>{children}</body>
    </html>
  );
}
