import { CASE_STUDIES, SITE_URL } from '@/lib/data';
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
    return [
        { url: SITE_URL, priority: 1 },
        ...CASE_STUDIES.map(({ slug }) => ({
            url: `${SITE_URL}/projects/${slug}`,
            priority: 0.8,
        })),
    ];
}
