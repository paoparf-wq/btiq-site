import migrarTiendanube from '@/content/blog/migrar-de-shopify-a-tiendanube-sin-perder-seo.md';
import buenRoas from '@/content/blog/que-es-un-buen-roas.md';

// Artículos del blog (/blog y /blog/[slug]).
//
// Para agregar uno:
// 1. Guarda el texto en content/blog/<slug>.md. Sin título H1 ni botón
//    final: la plantilla pone los dos.
// 2. Impórtalo arriba y agrega su ficha en POSTS.
//
// Publicación programada: un artículo aparece solo a las 9:00 de CDMX del
// día indicado en `date`. Antes de esa hora da 404 en btiq.mx, pero sí se ve
// en desarrollo local y en los previews de Vercel.

export type BlogPost = {
  slug: string;
  /** H1 de la página. */
  title: string;
  /** Título en Google. Máximo 60 caracteres. */
  metaTitle: string;
  /** Descripción en Google. Entre 140 y 160 caracteres. */
  description: string;
  category: string;
  /** Día de publicación, AAAA-MM-DD. */
  date: string;
  /** Última revisión de fondo, AAAA-MM-DD. */
  updated?: string;
  body: string;
};

const POSTS: BlogPost[] = [
  {
    slug: 'migrar-de-shopify-a-tiendanube-sin-perder-seo',
    title: 'Migrar de Shopify a Tiendanube sin perder SEO: guía paso a paso',
    metaTitle: 'Migrar de Shopify a Tiendanube sin perder SEO | btiq',
    description:
      'Qué guardar, qué redirigir y qué revisar para pasar tu tienda de Shopify a Tiendanube sin perder tu lugar en Google. Con checklist para el día del cambio.',
    category: 'Tiendanube',
    date: '2027-01-12',
    body: migrarTiendanube,
  },
  {
    slug: 'que-es-un-buen-roas',
    title: '¿Qué es un buen ROAS? Calcula el tuyo antes de subir presupuesto',
    metaTitle: '¿Qué es un buen ROAS? Cómo calcular el tuyo | btiq',
    description:
      'Un ROAS de 3 puede hacerte perder dinero. Aprende a calcular tu ROAS de equilibrio con IVA, envío y comisiones, con un ejemplo en pesos mexicanos.',
    category: 'Pauta',
    date: '2027-01-26',
    body: buenRoas,
  },
];

const SHOW_SCHEDULED =
  process.env.NODE_ENV === 'development' ||
  process.env.VERCEL_ENV === 'preview';

// CDMX no tiene horario de verano: siempre es UTC-6.
export function publishDate(post: BlogPost): Date {
  return new Date(`${post.date}T09:00:00-06:00`);
}

/** Artículos visibles, del más reciente al más antiguo. */
export function getPublishedPosts(): BlogPost[] {
  const now = Date.now();
  return POSTS.filter(
    (p) => SHOW_SCHEDULED || publishDate(p).getTime() <= now,
  ).sort((a, b) => b.date.localeCompare(a.date));
}

export function getPublishedPost(slug: string): BlogPost | undefined {
  return getPublishedPosts().find((p) => p.slug === slug);
}

export function formatDate(date: string): string {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString('es-MX', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function readingMinutes(post: BlogPost): number {
  return Math.max(1, Math.round(post.body.split(/\s+/).length / 200));
}
