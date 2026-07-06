import type { Metadata } from 'next';
import type { Viewport } from 'next';

import { ThemeProvider } from 'next-themes';
import { Onest } from 'next/font/google';
import './globals.css';
import Script from "next/script";

const onest = Onest({
  subsets: ['latin'],
});

export const viewport: Viewport = {
  themeColor: "#7C5CFF",
};

export const metadata: Metadata = {
  metadataBase: new URL('https://ytvoidmode.site'),
  title: {
    default: 'YTVoidMode – Block Distractions. Reclaim Your Focus.',
    template: '%s | YTVoidMode',
  },
  description:
    'YTVoidMode is a privacy-first browser productivity extension that helps you eliminate distractions, block addictive websites, clean up YouTube, create focus profiles, and stay productive. Built with Manifest V3, lightweight, secure, and 100% offline.',
  keywords: [
    'YTVoidMode',
    'browser extension',
    'productivity extension',
    'YouTube blocker',
    'website blocker',
    'focus mode',
    'distraction blocker',
    'YouTube cleanup',
    'browser productivity',
    'Chrome extension',
    'Manifest V3',
    'privacy first',
    'offline extension',
    'study extension',
    'deep work',
    'focus tools',
    'digital wellbeing',
    'attention management',
    'focus profiles'
  ],
  authors: [{ name: 'Pinkesh Roshan', url: 'https://ytvoidmode.site' }],
  creator: 'Pinkesh Roshan',
  publisher: 'YTVoidMode',
  applicationName: 'YTVoidMode',
  generator: 'Next.js',
  referrer: 'origin-when-cross-origin',
  category: 'productivity',
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'YTVoidMode – Block Distractions. Reclaim Your Focus.',
    description: 'Privacy-first browser productivity extension for blocking distractions and improving focus. Built with Manifest V3, 100% offline.',
    url: 'https://ytvoidmode.site',
    siteName: 'YTVoidMode',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/images/hero/hero-img.jpg',
        width: 1200,
        height: 630,
        alt: 'YTVoidMode Browser Extension Dashboard preview',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'YTVoidMode – Block Distractions. Reclaim Your Focus.',
    description: 'Privacy-first browser productivity extension for blocking distractions and improving focus. 100% offline.',
    creator: '@PinkeshRoshan',
    images: ['/images/hero/hero-img.jpg'],
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': 'https://ytvoidmode.site/#website',
      url: 'https://ytvoidmode.site/',
      name: 'YTVoidMode',
      description: 'YTVoidMode is a privacy-first browser productivity extension that helps you eliminate distractions, block addictive websites, clean up YouTube, create focus profiles, and stay productive.',
      publisher: {
        '@id': 'https://ytvoidmode.site/#organization'
      },
      inLanguage: 'en-US'
    },
    {
      '@type': 'Organization',
      '@id': 'https://ytvoidmode.site/#organization',
      name: 'YTVoidMode',
      url: 'https://ytvoidmode.site/',
      logo: {
        '@type': 'ImageObject',
        url: 'https://ytvoidmode.site/images/logo-black.svg'
      }
    },
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://ytvoidmode.site/#software',
      name: 'YTVoidMode',
      operatingSystem: 'Windows, macOS, Linux, Chrome OS',
      applicationCategory: 'BrowserApplication',
      browserRequirements: 'Requires Google Chrome or a Chromium-based browser.',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD'
      }
    }
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`bg-gray-50 dark:bg-dark-secondary min-h-screen flex flex-col ${onest.className}`}
      >

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-HYWJQLL2PS"
          strategy="afterInteractive"
        />

        <Script id="google-analytics" strategy="afterInteractive">
          {`
      window.dataLayer = window.dataLayer || [];
      function gtag(){dataLayer.push(arguments);}
      gtag('js', new Date());

      gtag('config', 'G-HYWJQLL2PS');
    `}
        </Script>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        <ThemeProvider disableTransitionOnChange>
          <div className="isolate flex flex-col flex-1">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
