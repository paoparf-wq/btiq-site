import type { Metadata, Viewport } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import Script from 'next/script';
import { StructuredData } from '@/components/StructuredData';
import { display, serif, mono } from '@/lib/fonts';
import './globals.css';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://btiq.mx';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'btiq digital | Marketing digital boutique en CDMX',
  description:
    'Performance marketing, web y eventos corporativos para marcas medianas mexicanas. Sin intermediarios. Sin métricas que no venden. Partner oficial de Tiendanube.',
  openGraph: {
    title: 'btiq digital | Estamos en tu nómina',
    description:
      'No somos tu agencia. Estamos en tu nómina. Performance marketing, web y eventos para marcas medianas mexicanas.',
    url: SITE_URL,
    siteName: 'btiq digital',
    locale: 'es_MX',
    alternateLocale: ['en_US'],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'btiq digital | Estamos en tu nómina',
    description:
      'Performance, web y eventos para marcas medianas mexicanas. Hablas con los dueños.',
  },
  alternates: {
    canonical: SITE_URL,
    languages: {
      es: SITE_URL,
      en: `${SITE_URL}/en`,
      'x-default': SITE_URL,
    },
  },
  robots: { index: true, follow: true },
  // Google Search Console. El token viene de la variable NEXT_PUBLIC_GSC_TOKEN
  // en Vercel (Settings → Environment Variables). Paola lo obtiene en
  // search.google.com/search-console al agregar btiq.mx como propiedad y
  // elegir el método "Etiqueta HTML". Sin el token, Next no inyecta el meta
  // — no rompe nada, solo no se verifica la propiedad.
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_TOKEN,
  },
};

export const viewport: Viewport = {
  themeColor: '#0d0e0c',
  width: 'device-width',
  initialScale: 1,
};

const GA_ID = process.env.NEXT_PUBLIC_GA4_ID;
// Google Ads conversion ID — aparece en el HTML, no es secreto. Hardcodeado
// para no requerir configuración extra en Vercel; cambiar aquí si Paola usa
// otra cuenta de Ads.
const ADS_ID = 'AW-18284380417';
const HUBSPOT_PORTAL_ID =
  process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID ?? '51657541';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      // 'dark' activa las CSS variables dark de shadcn para que los
      // componentes de Cult UI sean coherentes con la paleta dark del sitio.
      // Cargamos las 5 fuentes en <html>: Inter + Instrument Serif + JetBrains
      // para el home (Editorial), y Geist Sans + Mono para /diagnostico legacy.
      className={`dark ${display.variable} ${serif.variable} ${mono.variable} ${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body>
        <StructuredData />
        {/* gtag.js — un solo script para GA4 (analytics) y Google Ads
            (conversiones). El src puede usar cualquiera de los dos IDs;
            cada config() registra una propiedad distinta. */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID ?? ADS_ID}`}
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            ${GA_ID ? `gtag('config', '${GA_ID}', { send_page_view: true });` : ''}
            gtag('config', '${ADS_ID}');
          `}
        </Script>
        {HUBSPOT_PORTAL_ID && (
          <Script
            id="hs-script-loader"
            src={`//js.hs-scripts.com/${HUBSPOT_PORTAL_ID}.js`}
            strategy="afterInteractive"
          />
        )}
        {children}
      </body>
    </html>
  );
}
