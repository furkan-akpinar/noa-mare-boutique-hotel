import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000');

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'NOA MARE — Butik Otel', template: '%s' },
  description:
    'Deniz, mimari ve dinginliğin bir araya geldiği, Milos’ta özel bir kaçış.',
  openGraph: {
    title: 'NOA MARE — Butik Otel',
    description:
      'Deniz, mimari ve dinginliğin bir araya geldiği, Milos’ta özel bir kaçış.',
    type: 'website',
    images: [
      {
        url: '/og.png',
        width: 1731,
        height: 909,
        alt: 'NOA MARE — Deniz, mimari ve dinginliğin bir araya geldiği özel bir kaçış.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NOA MARE — Butik Otel',
    description:
      'Deniz, mimari ve dinginliğin bir araya geldiği, Milos’ta özel bir kaçış.',
    images: ['/og.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="tr">
      <body>
        {children}
        <Script src="/assets/js/site.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
