import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import { Providers } from '@/components/providers';
import './styles/globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: {
    default: 'Borderless — Commerce sin fronteras, sin fees abusivos, sin excusas',
    template: '%s | Borderless',
  },
  description: 'La plataforma de comercio electrónico que pone a los merchants primero. Sin fees escondidos, sin límites, sin excusas.',
  keywords: ['ecommerce', 'commerce', 'shopify alternative', 'tienda online', 'ventas online'],
  authors: [{ name: 'Borderless Team' }],
  creator: 'Borderless',
  publisher: 'Borderless',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://borderless.shop',
    siteName: 'Borderless',
    title: 'Borderless — Commerce sin fronteras',
    description: 'La plataforma de comercio electrónico que pone a los merchants primero.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Borderless - Commerce sin fronteras',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Borderless — Commerce sin fronteras',
    description: 'La plataforma de comercio electrónico que pone a los merchants primero.',
    images: ['/og-image.png'],
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-white text-black">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
