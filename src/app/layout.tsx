import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://pilelisineklik.com.tr'),
  title: {
    default: 'Pileli Sineklik Premium Kalite Hızlı Montaj Şimdi',
    template: '%s | Pileli Sineklik Premium Kalite',
  },
  description:
    'Pileli Sineklik sistemleri evinizi sineklerden korur. Alüminyum çerçeve, fiberglas tül, ölçüye özel üretim. Hızlı montaj, uzun ömürlü kullanım. Şimdi sipariş verin keşfet.',
  keywords: [
    'pileli sineklik',
    'plise sineklik',
    'sineklik',
    'sineklik firmaları',
    'plise perde',
    'pileli sineklik fiyatı',
    'alüminyum sineklik',
    'ölçüye özel sineklik',
    'kapı sinekliği',
    'pencere sinekliği',
    'Gebze sineklik',
  ],
  authors: [{ name: 'Pileli Sineklik', url: 'https://pilelisineklik.com.tr' }],
  creator: 'Pileli Sineklik',
  publisher: 'Pileli Sineklik',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 },
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'https://pilelisineklik.com.tr',
    siteName: 'Pileli Sineklik',
    title: 'Pileli Sineklik Premium Kalite Hızlı Montaj',
    description:
      'Pileli Sineklik sistemleri evinizi sineklerden korur. Alüminyum çerçeve, fiberglas tül, ölçüye özel üretim. Hızlı montaj, uzun ömürlü kullanım.',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'Pileli Sineklik' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@FenetreSystems',
    creator: '@FenetreSystems',
    title: 'Pileli Sineklik Premium Kalite Hızlı Montaj',
    description: 'Pileli Sineklik sistemleri evinizi sineklerden korur. Alüminyum çerçeve, fiberglas tül, ölçüye özel üretim.',
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: 'https://pilelisineklik.com.tr',
    languages: { 'tr-TR': 'https://pilelisineklik.com.tr' },
  },
  verification: {
    google: 'GOOGLE_SITE_VERIFICATION_TOKEN',
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" dir="ltr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <meta name="geo.region" content="TR-41" />
        <meta name="geo.placename" content="Gebze, Kocaeli" />
        <meta name="geo.position" content="40.8027;29.4310" />
        <meta name="ICBM" content="40.8027, 29.4310" />
      </head>
      <body>{children}</body>
    </html>
  );
}
