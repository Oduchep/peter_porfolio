import type { Metadata } from 'next';
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google';
import './globals.css';
import { Footer, Header } from '@/components/sections/layout';
import { ContactSection } from '@/components/widgets';
import { externalRoutes } from '@/utils/PortfolioRoutes';
import {
  keywords,
  openGraph,
  roles,
  siteDescription,
  siteTitle,
  siteUrl,
} from '@/utils/seo';

const geist = Geist({
  variable: '--font-geist',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const instrumentSerif = Instrument_Serif({
  variable: '--font-instrument-serif',
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: '%s | Peter Okerulu',
  },
  description: siteDescription,
  keywords,
  authors: [{ name: 'Peter Okerulu', url: siteUrl }],
  creator: 'Peter Okerulu',
  openGraph: openGraph({
    url: siteUrl,
    title: siteTitle,
    description: siteDescription,
  }),
  twitter: {
    card: 'summary_large_image',
    title: siteTitle,
    description: siteDescription,
    creator: '@JuanPedro_Mario',
    images: ['/assets/images/peter_headshot.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
  icons: {
    apple: '/assets/images/peter_headshot.png',
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Peter Okerulu',
      alternateName: [
        'Peter Okerulu Portfolio',
        'Oduchep',
        'Peter Okerulu, Software Developer',
      ],
      description: siteDescription,
      publisher: { '@id': `${siteUrl}/#person` },
      inLanguage: 'en',
    },
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: 'Peter Okerulu',
      url: siteUrl,
      image: `${siteUrl}/assets/images/peter_headshot.png`,
      description: siteDescription,
      jobTitle: roles,
      hasOccupation: roles.map((name) => ({
        '@type': 'Occupation',
        name,
        occupationLocation: { '@type': 'Country', name: 'Nigeria' },
      })),
      knowsAbout: [
        'Software Development',
        'Frontend Development',
        'Backend Development',
        'Full-Stack Development',
        'Project Management',
        'Agile Delivery',
        'React',
        'Next.js',
        'TypeScript',
        'JavaScript',
        'NestJS',
        'Node.js',
        'PostgreSQL',
        'Redis',
        'REST APIs',
        'Tailwind CSS',
        'Fintech',
        'SaaS',
        'Point of Sale Systems',
      ],
      worksFor: {
        '@type': 'Organization',
        name: 'MAJFintech',
      },
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Port Harcourt',
        addressRegion: 'Rivers',
        addressCountry: 'NG',
      },
      sameAs: [
        externalRoutes.GITHUB,
        externalRoutes.LINKEDIN,
        externalRoutes.TWITTER,
      ],
    },
  ],
};

const themeScript = `try{if(localStorage.getItem('theme')==='light')document.documentElement.classList.remove('dark')}catch(e){}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang='en'
      className='dark'
      data-scroll-behavior='smooth'
      suppressHydrationWarning
    >
      <head>
        {/* Apply the saved theme before first paint to avoid a flash */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body
        className={`${geist.variable} ${geistMono.variable} ${instrumentSerif.variable} antialiased`}
      >
        <a
          href='#main'
          className='bg-fg text-bg sr-only z-100 rounded-full px-4 py-2 text-sm focus:not-sr-only focus:fixed focus:top-3 focus:left-3'
        >
          Skip to content
        </a>
        <div className='flex min-h-screen flex-col'>
          <Header />
          <main id='main'>{children}</main>
          <ContactSection />
          <Footer />
        </div>
      </body>
    </html>
  );
}
