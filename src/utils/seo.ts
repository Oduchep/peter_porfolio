import type { Metadata } from 'next';

export const siteUrl = 'https://www.oduchep.com';

export const siteTitle =
  'Peter Okerulu | Full-Stack Software Developer & Project Manager';

export const siteDescription =
  'Peter Okerulu is a full-stack software developer and project manager in Nigeria: frontend with React and Next.js, backend with NestJS and PostgreSQL.';

// Roles people search for; each is backed by real work on the site.
export const roles = [
  'Software Developer',
  'Software Engineer',
  'Frontend Developer',
  'Backend Developer',
  'Full-Stack Developer',
  'Project Manager',
];

export const keywords = [
  'Peter Okerulu',
  ...roles,
  'Fullstack Developer',
  'Frontend Engineer',
  'Web Developer',
  'Technical Project Manager',
  'React Developer',
  'Next.js Developer',
  'NestJS Developer',
  'Node.js Developer',
  'TypeScript Developer',
  'Software Developer Nigeria',
  'Full-Stack Developer Nigeria',
  'Software Developer Port Harcourt',
  'Remote Software Developer',
  'Hire a software developer',
  'portfolio',
];

const defaultImage = {
  url: '/assets/images/peter_headshot.png',
  width: 640,
  height: 640,
  alt: 'Peter Okerulu, full-stack software developer and project manager',
};

/**
 * Next.js replaces (not merges) a parent's openGraph when a page sets its own,
 * so pages build theirs from this to keep the site name, locale and image.
 */
export const openGraph = (
  og: NonNullable<Metadata['openGraph']>
): NonNullable<Metadata['openGraph']> => ({
  type: 'website',
  locale: 'en_US',
  siteName: "Peter Okerulu's Portfolio",
  images: [defaultImage],
  ...og,
});
