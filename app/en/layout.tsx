import type { Metadata } from 'next';

// Layout de /en. Hereda el root layout (fuentes, scripts GA/HubSpot,
// StructuredData). Agrega metadata EN-US + hreflang + script client que
// setea document.documentElement.lang = 'en' (workaround: Next 14 no
// permite overridear <html lang> en nested layouts sin romper la
// estructura global).
//
// Nota: Google Search Console verification token vive en root layout y
// aplica al dominio completo — no hace falta repetirlo acá.

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://btiq.mx';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'btiq digital | Boutique digital marketing from Mexico City',
  description:
    'Performance marketing, ecommerce and events for mid-market Mexican and LatAm brands. No middle layers. No vanity metrics. Official Tiendanube partner.',
  openGraph: {
    title: "btiq digital | We're on your payroll",
    description:
      "We're not your agency. We're on your payroll. Performance marketing, ecommerce and events for mid-market Mexican and LatAm brands.",
    url: `${SITE_URL}/en`,
    siteName: 'btiq digital',
    locale: 'en_US',
    alternateLocale: ['es_MX'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: "btiq digital | We're on your payroll",
    description:
      'Performance, ecommerce and events for mid-market Mexican brands. You talk to the owners.',
  },
  alternates: {
    canonical: `${SITE_URL}/en`,
    languages: {
      es: SITE_URL,
      en: `${SITE_URL}/en`,
      'x-default': SITE_URL,
    },
  },
  robots: { index: true, follow: true },
};

export default function EnLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Aplica lang="en" en el DOM antes de hydration para que screen
          readers y Googlebot-JS lean el idioma correcto. El HTML inicial
          servido por Next tiene lang="es" (hereda del root layout) —
          este script inline corre en orden de documento, antes de React. */}
      <script
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.lang = 'en';`,
        }}
      />
      {children}
    </>
  );
}
