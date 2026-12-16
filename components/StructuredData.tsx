import { tokens } from '@/lib/tokens';

// Schema.org JSON-LD. Permite a Google armar el Knowledge Panel + rich
// snippets, y da a LLMs (ChatGPT, Perplexity, Claude) data estructurada
// citable. Se inyecta en el <body> del layout, server-rendered.
//
// Estructura:
// · ORGANIZATION_LD: ProfessionalService (subclase de LocalBusiness) con
//   datos canónicos. Dobles @type para compatibilidad con crawlers que
//   solo entienden Organization.
// · WEBSITE_LD: WebSite con publisher → Organization.
// · SERVICES_LD: 4 Service children del Organization, para que Google los
//   liste en resultados de "agencias de performance marketing CDMX" etc.

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://btiq.mx';

const ORG_ID = `${SITE_URL}/#organization`;

const ORGANIZATION_LD = {
  '@context': 'https://schema.org',
  '@type': ['ProfessionalService', 'Organization'],
  '@id': ORG_ID,
  name: 'btiq digital',
  alternateName: 'btiq',
  url: SITE_URL,
  logo: `${SITE_URL}/icon`,
  image: `${SITE_URL}/opengraph-image`,
  description:
    'Marketing digital boutique en CDMX. Performance, web y eventos para marcas medianas mexicanas. Partner oficial de Tiendanube.',
  slogan: 'No somos tu agencia. Estamos en tu nómina.',
  foundingDate: '2024',
  priceRange: '$$',
  founder: {
    '@type': 'Person',
    name: 'Paola Parra',
    jobTitle: 'Digital Marketing Director',
    sameAs: tokens.contact.linkedin,
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Ciudad de México',
    addressRegion: 'CDMX',
    addressCountry: 'MX',
  },
  areaServed: [
    { '@type': 'Country', name: 'Mexico' },
    { '@type': 'Country', name: 'Colombia' },
    { '@type': 'Country', name: 'Chile' },
    { '@type': 'Country', name: 'United States' },
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    telephone: '+52-55-3734-4652',
    email: tokens.contact.email,
    availableLanguage: ['Spanish', 'English'],
  },
  sameAs: [tokens.contact.linkedin],
  knowsAbout: [
    'Performance marketing',
    'E-commerce',
    'Tiendanube',
    'Marketplaces',
    'CRM & marketing automation',
    'Eventos corporativos',
    'Paid media',
    'SEO',
    'Inteligencia de mercado',
    'IA aplicada al marketing',
  ],
  award: 'Tiendanube Partner oficial México',
} as const;

const WEBSITE_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: SITE_URL,
  name: 'btiq digital',
  inLanguage: 'es-MX',
  publisher: { '@id': ORG_ID },
} as const;

// WebPage del home con speakable: marca qué partes puede leer un asistente
// de voz (Google Assistant, Siri). Los selectores apuntan al claim principal
// del hero y al bloque de FAQ — lo que un usuario preguntaría en voz alta.
const WEBPAGE_LD = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${SITE_URL}/#webpage`,
  url: SITE_URL,
  name: 'btiq digital | Marketing digital boutique en CDMX',
  isPartOf: { '@id': `${SITE_URL}/#website` },
  about: { '@id': ORG_ID },
  primaryImageOfPage: `${SITE_URL}/opengraph-image`,
  inLanguage: 'es-MX',
  speakable: {
    '@type': 'SpeakableSpecification',
    cssSelector: ['#hero-claim', '#faq'],
  },
} as const;

const SERVICES_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${SITE_URL}/#service-atraccion`,
      name: 'Atracción — Performance Marketing',
      serviceType: 'Performance marketing',
      provider: { '@id': ORG_ID },
      description:
        'Meta Ads, Google Ads, TikTok Ads, SEO, contenido orgánico y eventos para que la marca llegue a quien sí compra. ROAS promedio 4.8×.',
      areaServed: ['Mexico', 'Colombia', 'Chile', 'US-Hispanic'],
    },
    {
      '@type': 'Service',
      '@id': `${SITE_URL}/#service-conversion`,
      name: 'Conversión — Web & E-commerce',
      serviceType: 'E-commerce development',
      provider: { '@id': ORG_ID },
      description:
        'Desarrollo de sitios en Next.js y WordPress, tiendas Tiendanube (partners certificados), Mercado Libre, Amazon, TikTok Shop y optimización CRO con GA4 y Tag Manager.',
      areaServed: ['Mexico', 'Colombia', 'Chile', 'US-Hispanic'],
    },
    {
      '@type': 'Service',
      '@id': `${SITE_URL}/#service-fidelizacion`,
      name: 'Fidelización — CRM & Automatización',
      serviceType: 'CRM & marketing automation',
      provider: { '@id': ORG_ID },
      description:
        'HubSpot, workflows de email marketing, WhatsApp Business, chatbots y remarketing dinámico multi-canal para convertir clientes en compradores recurrentes.',
      areaServed: ['Mexico', 'Colombia', 'Chile', 'US-Hispanic'],
    },
    {
      '@type': 'Service',
      '@id': `${SITE_URL}/#service-ia`,
      name: 'Inteligencia + IA aplicada',
      serviceType: 'Marketing intelligence',
      provider: { '@id': ORG_ID },
      description:
        'Inteligencia de mercado cuali/cuanti, EventScore para evaluación de eventos, IA aplicada (automatizaciones, agentes, predictivo) y dashboards con data storytelling.',
      areaServed: ['Mexico', 'Colombia', 'Chile', 'US-Hispanic'],
    },
  ],
} as const;

export function StructuredData() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(ORGANIZATION_LD),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(WEBSITE_LD),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(WEBPAGE_LD),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(SERVICES_LD),
        }}
      />
    </>
  );
}
