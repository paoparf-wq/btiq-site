import type { MetadataRoute } from 'next';
import { SERVICIOS } from '@/lib/servicios-data';
import { getPublishedPosts, publishDate } from '@/lib/blog-data';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://btiq.mx';

// /sitemap.xml dinámico. Incluye home + landings de campaña + las 4
// páginas de servicio (generadas dinámicamente desde servicios-data.ts) +
// el blog. Se regenera cada hora para sumar los artículos programados.
// /aviso-de-privacidad queda fuera porque está marcado como noindex.

export const revalidate = 3600;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const posts = getPublishedPosts();
  return [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 1,
      alternates: {
        languages: {
          es: SITE_URL,
          en: `${SITE_URL}/en`,
          'x-default': SITE_URL,
        },
      },
    },
    {
      url: `${SITE_URL}/en`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.9,
      alternates: {
        languages: {
          es: SITE_URL,
          en: `${SITE_URL}/en`,
          'x-default': SITE_URL,
        },
      },
    },
    {
      url: `${SITE_URL}/diagnostico`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/cotizador`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    ...SERVICIOS.map((s) => ({
      url: `${SITE_URL}/servicios/${s.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.85,
    })),
    // El índice entra cuando ya hay al menos un artículo publicado.
    ...(posts.length > 0
      ? [
          {
            url: `${SITE_URL}/blog`,
            lastModified: publishDate(posts[0]),
            changeFrequency: 'weekly' as const,
            priority: 0.7,
          },
        ]
      : []),
    ...posts.map((p) => ({
      url: `${SITE_URL}/blog/${p.slug}`,
      lastModified: p.updated ? new Date(`${p.updated}T09:00:00-06:00`) : publishDate(p),
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
  ];
}
