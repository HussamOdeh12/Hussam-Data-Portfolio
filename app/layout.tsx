import type { Metadata } from 'next';
import { Young_Serif, Manrope } from 'next/font/google';
import './globals.css';
import { RESUME_DATA } from '@/lib/resume-data';

const youngSerif = Young_Serif({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-young-serif',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-manrope',
  display: 'swap',
});

const SITE_URL = 'https://hussam-data-portfolio.vercel.app/';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: RESUME_DATA.metadata.title,
  description: RESUME_DATA.metadata.description,
  keywords: RESUME_DATA.metadata.keywords,
  authors: [{ name: RESUME_DATA.name }],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: RESUME_DATA.metadata.title,
    description: RESUME_DATA.metadata.description,
    url: SITE_URL,
    siteName: RESUME_DATA.name,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: RESUME_DATA.metadata.title,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: RESUME_DATA.metadata.title,
    description: RESUME_DATA.metadata.description,
    images: ['/og-image.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${youngSerif.variable} ${manrope.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  if (typeof window !== 'undefined') {
                    var _fetch = window.fetch ? window.fetch.bind(window) : undefined;
                    try {
                      Object.defineProperty(window, 'fetch', {
                        get: function() { return _fetch; },
                        set: function(fn) { _fetch = fn; },
                        configurable: true,
                        enumerable: true
                      });
                    } catch (e) {
                      try {
                        var proto = Object.getPrototypeOf(window);
                        if (proto) {
                          Object.defineProperty(proto, 'fetch', {
                            get: function() { return _fetch; },
                            set: function(fn) { _fetch = fn; },
                            configurable: true,
                            enumerable: true
                          });
                        }
                      } catch (err) {}
                    }
                  }
                } catch (_) {}
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: RESUME_DATA.name,
              jobTitle: RESUME_DATA.brandSubtitle,
              description: RESUME_DATA.metadata.description,
              url: SITE_URL,
              email: `mailto:${RESUME_DATA.email}`,
              telephone: RESUME_DATA.phone,
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Abu Dhabi',
                addressCountry: 'AE',
              },
              sameAs: [RESUME_DATA.linkedin, RESUME_DATA.github],
            }),
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#081822] text-white font-sans antialiased"
      >
        {children}
      </body>
    </html>
  );
}
