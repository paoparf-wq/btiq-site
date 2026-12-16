import type { MetadataRoute } from 'next';
import { SERVICIOS } from '@/lib/servicios-data';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://btiq.mx';

// /sitemap.xml dinámico. Incluye home + landings de campaña + las 4
// páginas de servicio (generadas dinámicamente desde servicios-data.ts).
// /aviso-de-privacidad queda fuera porque está marcado como noindex.

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 1,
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
  ];
}
