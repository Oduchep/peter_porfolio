import type { Metadata } from 'next';
import { Container } from '@/components/elements';
import { ProjectRow } from '@/components/widgets';
import { Projects } from '@/utils/data';
import { openGraph, siteUrl } from '@/utils/seo';

const title = 'Work: Full-Stack, Frontend & Backend Projects';
const description =
  'Projects by Peter Okerulu, software developer and project manager: full-stack builds, frontend apps and NestJS APIs for fintech, SaaS, retail and hospitality.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteUrl}/work` },
  openGraph: openGraph({
    title: `${title} | Peter Okerulu`,
    description,
    url: `${siteUrl}/work`,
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
      name: 'Work',
      item: 'https://www.oduchep.com/work',
    },
  ],
};

const WorkPage = () => {
  return (
    <>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <section className='pt-16 pb-24 md:pt-24 md:pb-32'>
        <Container>
          <p className='rise text-subtle font-mono text-xs'>
            Work · {Projects.length} projects
          </p>
          <h1 className='rise mt-6 max-w-4xl text-[clamp(2.4rem,5vw,4rem)] leading-[1.04] font-medium tracking-[-0.04em] text-balance'>
            Client products and side projects,{' '}
            <em className='font-serif font-normal'>newest first.</em>
          </h1>
          <p className='rise text-muted mt-6 max-w-2xl text-lg leading-relaxed text-pretty'>
            Most of my work lives in private codebases for fintech and
            marketplace teams. Open a project to see what it is and what I did
            on it.
          </p>

          <div className='border-line mt-16 border-t'>
            {[...Projects]
              .sort((a, b) => b.year - a.year)
              .map((project) => (
                <ProjectRow key={project.slug} project={project} />
              ))}
          </div>
        </Container>
      </section>
    </>
  );
};

export default WorkPage;
