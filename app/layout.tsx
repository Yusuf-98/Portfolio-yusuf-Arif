import type { Metadata } from 'next';
import { Red_Hat_Display } from 'next/font/google';
import { HashScroll } from '@/components/layout/HashScroll';
import './globals.css';

const redHatDisplay = Red_Hat_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-red-hat-display',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://yusuf-arif.vercel.app'),
  title: 'yusuf Arif | Full-Stack Developer Portfolio',
  description:
    'yusuf Arif is a full-stack developer and founder of bikinwebmu.com, building React, Next.js and Cloudflare products with live demos, tests, CI and Lighthouse 96 to 100 on mobile.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' className={`${redHatDisplay.variable}`}>
      <body className='antialiased'>
        {children}
        <HashScroll />
      </body>
    </html>
  );
}
