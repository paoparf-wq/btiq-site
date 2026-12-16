import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SERVICIOS, getServicioBySlug } from '@/lib/servicios-data';
import { ServiceDetailPage } from '@/components/brand/ServiceDetailPage';
import { Breadcrumbs } from '@/components/Breadcrumbs';

// Dynamic route /servicios/[slug]. En build genera las 4 páginas estáticas
// (performance-marketing, ecommerce, crm-automatizacion, inteligencia-ia)
// definidas en lib/servicios-data.ts.
//
// Cada página:
// · Metadata propia (title, description, OG, canonical) via generateMetadata
// · Service schema JSON-LD específico
// · FAQPage schema con las FAQs locales
// · BreadcrumbList schema
// · UI renderizada por el componente compartido ServiceDetailPage

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://btiq.mx';

export function generateStaticParams() {
  return SERVICIOS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = getServicioBySlug(slug);
  if (!s) return {};
  const canonical = `${SITE_URL}/servicios/${s.slug}`;
  return {
    title: `${s.title} | btiq digital`,
    description: s.intro.substring(0, 160),
    alternates: { canonical },
    openGraph: {
      title: `${s.title} | btiq digital`,
      description: s.claim,
      url: canonical,
      siteName: 'btiq digital',
      locale: 'es_MX',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `${s.title} | btiq digital`,
      description: s.claim,
    },
    robots: { index: true, follow: true },
  };
}

export default async function ServicioPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = getServicioBySlug(slug);
  if (!s) notFound();

  const canonical = `${SITE_URL}/servicios/${s.slug}`;

  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${canonical}#service`,
    name: s.title,
    serviceType: s.stage,
    provider: { '@id': `${SITE_URL}/#organization` },
    description: s.intro,
    url: canonical,
    areaServed: ['Mexico', 'Colombia', 'Chile', 'US-Hispanic'],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: s.title,
      itemListElement: s.incluye.map((item) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: item.nombre,
          description: item.detalle,
        },
      })),
    },
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: s.faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <>
      <Breadcrumbs
        items={[
          { name: 'Inicio', url: SITE_URL },
          { name: 'Servicios', url: `${SITE_URL}/#servicios` },
          { name: s.stage, url: canonical },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <ServiceDetailPage servicio={s} />
    </>
  );
}
