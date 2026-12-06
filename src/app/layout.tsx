import '~/styles/globals.css';

import { Toaster } from 'react-hot-toast';

import { GeistSans } from 'geist/font/sans';
import { PageProgress } from '~/components';
import type { Metadata } from 'next';
import type { Viewport } from 'next';

const SITE_URL = 'https://gymkhananita.com';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: '%s | Gymkhana NITA',
    default: 'Gymkhana NITA',
  },
  description:
    'Experience Gymkhana NIT Agartala: explore clubs, events, and dive into college life! Join the excitement today!',
  applicationName: 'Gymkhana NITA',
  keywords: [
    'NIT Agartala',
    'College Events',
    'Gymkhana',
    'Gymkhana NITA',
    'NITA',
  ],
  creator: 'Gymkhana NITA',
  publisher: 'Gymkhana NITA',
  icons: [
    { rel: 'icon', url: '/favicon.ico' },
    { rel: 'apple-touch-icon', url: '/apple-touch-icon.png' },
  ],
  manifest: '/manifest.json',
  twitter: {
    card: 'summary_large_image',
    title: 'Gymkhana NITA',
    description:
      'Experience Gymkhana NIT Agartala: explore clubs, events, and dive into college life! Join the excitement today!',
    images: [
      {
        url: `/api/og`,
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: `Gymkhana NITA`,
      },
    ],
  },
  openGraph: {
    title: 'Gymkhana NITA',
    description:
      'Experience Gymkhana NIT Agartala: explore clubs, events, and dive into college life! Join the excitement today!',
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    images: [
      {
        url: `/api/og`,
        width: 1200,
        height: 630,
        type: 'image/png',
        alt: `Gymkhana NITA`,
      },
    ],
  },
  other: {
    'msapplication-tap-highlight': 'no',
    'apple-mobile-web-app-capable': 'yes',
    'apple-mobile-web-app-status-bar-style': 'default',
    'apple-mobile-web-app-title': 'Gymkhana NITA',
    'msapplication-TileColor': '#fff',
  },
};

export const viewport: Viewport = {
  themeColor: 'white',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang='en'>
      <body className={`${GeistSans.className}`}>
        <PageProgress />
        {children}
        <Toaster position='bottom-right' />
      </body>
    </html>
  );
}
