import type { Metadata } from 'next';
import { AboutHero, HowIWork, OutsideWork } from '@/components/sections/about';
import { ExperienceSection } from '@/components/sections/home';
import { openGraph, siteUrl } from '@/utils/seo';

const title = 'About Peter Okerulu | Software Developer & Project Manager';
const description =
  'About Peter Okerulu: a software developer and project manager since 2020, working across frontend (React, Next.js), backend (NestJS, PostgreSQL) and delivery.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${siteUrl}/about` },
  openGraph: openGraph({
    type: 'profile',
    title,
    description,
    url: `${siteUrl}/about`,
  }),
};

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://www.oduchep.com',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'About',
      item: 'https://www.oduchep.com/about',
    },
  ],
};

const AboutPage = () => {
  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <AboutHero />
      <HowIWork />
      <ExperienceSection index='03' />
      <OutsideWork />
    </>
  );
};

export default AboutPage;
