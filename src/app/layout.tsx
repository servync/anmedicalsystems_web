import type { Metadata } from 'next';
import { Outfit, Public_Sans, Inter } from 'next/font/google';
import './globals.css';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import Header from '@/components/Header';
import { getRefurbishedBrand } from '@/lib/site-snapshot';
import Footer from '@/components/Footer';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-headline',
  display: 'swap',
  adjustFontFallback: true,
});

const publicSans = Public_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
  adjustFontFallback: true,
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-label',
  display: 'swap',
  adjustFontFallback: true,
});

import { COMPANY_NAME } from '@/constants';

export const metadata: Metadata = {
  title: COMPANY_NAME,
  description: 'Trusted Medical Equipment Distribution Partner',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${outfit.variable} ${publicSans.variable} ${inter.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="bg-background text-on-surface font-body selection:bg-primary/20">
        <Header refurbishedLogo={(await getRefurbishedBrand()).logo} />
        <main className="mt-20 min-w-0 max-w-full flex-1 overflow-x-clip">
          {children}
        </main>
        <Footer />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
