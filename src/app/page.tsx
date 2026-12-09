import type { Metadata } from 'next';
import {
  ExperienceSection,
  HomeHero,
  SelectedWork,
  TestimonialsSection,
} from '@/components/sections/home';
import { openGraph, siteDescription, siteTitle, siteUrl } from '@/utils/seo';

export const metadata: Metadata = {
  title: { absolute: siteTitle },
  description: siteDescription,
  alternates: { canonical: siteUrl },
  openGraph: openGraph({
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
  }),
};

export default function Home() {
  return (
    <>
      <HomeHero />
      <SelectedWork />
      <ExperienceSection />
      <TestimonialsSection />
    </>
  );
}
