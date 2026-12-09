import type { MetadataRoute } from 'next';
import { Projects } from '@/utils/data';
import { siteUrl } from '@/utils/seo';

// When a page's content changes, bump its date here (YYYY-MM-DD). Google
// trusts lastmod only if it matches real changes, so don't use the build time.
const lastUpdated = {
  home: '2026-12-09',
  about: '2026-12-09',
  work: '2026-12-09',
  // Default for case studies; set `updated` on a project to override it.
  projects: '2026-12-09',
};

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: lastUpdated.home,
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${siteUrl}/about`,
      lastModified: lastUpdated.about,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${siteUrl}/work`,
      lastModified: lastUpdated.work,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...Projects.map((project) => ({
      url: `${siteUrl}/work/${project.slug}`,
      lastModified: project.updated ?? lastUpdated.projects,
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
  ];
}
