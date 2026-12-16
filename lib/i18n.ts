// Diccionario central para traducción ES/EN.
//
// Scope actual (MVP): Nav + Footer + Hero + copy de /en landing.
// Los demás componentes del home (Services, Casos, Partner, etc.) y las
// subrutas (/servicios/*, /blog, /cotizador, /diagnostico) viven solo en
// ES. El sitio /en tiene hreflang bidireccional apuntando a /.
//
// Para agregar una nueva cadena:
// 1. Añádela a dict.es con una key semántica (ej. nav.services).
// 2. Añade la versión EN en dict.en con la misma key.
// 3. Úsala con t('nav.services', locale).

export type Locale = 'es' | 'en';

export const LOCALES: Locale[] = ['es', 'en'];
export const DEFAULT_LOCALE: Locale = 'es';

type Dict = Record<string, string>;

const dict: Record<Locale, Dict> = {
  es: {
    // Nav
    'nav.servicios': 'Servicios',
    'nav.tiendanube': 'Tiendanube',
    'nav.proceso': 'Proceso',
    'nav.nosotros': 'Nosotros',
    'nav.faq': 'FAQ',
    'nav.blog': 'Blog',
    'nav.cta': 'Agenda una llamada',
    'nav.menu_open': 'Abrir menú',
    'nav.menu_close': 'Cerrar menú',
    'nav.site_name': 'btiq digital — inicio',
    'nav.sections': 'Secciones',
    'nav.switch_label': 'Idioma',

    // Hero
    'hero.eyebrow_city': 'CDMX',
    'hero.eyebrow_metric': 'ROAS 4.8×',
    'hero.eyebrow_vertical': 'Performance',
    'hero.h1_before_mark': 'No somos tu agencia. Estamos en tu',
    'hero.h1_mark': 'nómina',
    'hero.h1_after_mark': '.',
    'hero.sub':
      'Performance marketing, web y eventos para marcas medianas mexicanas que ya validaron su producto. Hablas con los dueños. Sin intermediarios, sin métricas que no venden.',
    'hero.cta_primary': 'Agenda una llamada',
    'hero.cta_secondary': 'Calcula tu ahorro',

    // Métricas Hero
    'metric.roas.label': 'ROAS promedio',
    'metric.roas.delta': '+38% vs benchmark',
    'metric.conv.label': 'Conversión',
    'metric.conv.delta': 'lift a 6 meses',
    'metric.cac.label': 'CAC',
    'metric.cac.delta': 'reducción media',

    // Footer
    'footer.copyright': '© 2026 btiq digital · Made in CDMX',
    'footer.updated': 'Actualizado',
    'footer.privacy': 'Aviso de privacidad',

    // /en landing specific
    'enlanding.spanish_site_title': 'El sitio completo está en español',
    'enlanding.spanish_site_desc':
      'Operamos en México, Colombia, Chile y el mercado US-Hispanic. El sitio completo —servicios, casos, procesos, FAQ y blog— vive en español.',
    'enlanding.spanish_site_cta': 'Ver sitio en español',
  },
  en: {
    // Nav
    'nav.servicios': 'Services',
    'nav.tiendanube': 'Tiendanube',
    'nav.proceso': 'Process',
    'nav.nosotros': 'About',
    'nav.faq': 'FAQ',
    'nav.blog': 'Blog',
    'nav.cta': 'Book a call',
    'nav.menu_open': 'Open menu',
    'nav.menu_close': 'Close menu',
    'nav.site_name': 'btiq digital — home',
    'nav.sections': 'Sections',
    'nav.switch_label': 'Language',

    // Hero
    'hero.eyebrow_city': 'Mexico City',
    'hero.eyebrow_metric': '4.8× ROAS',
    'hero.eyebrow_vertical': 'Performance',
    'hero.h1_before_mark': "We're not your agency. We're on your",
    'hero.h1_mark': 'payroll',
    'hero.h1_after_mark': '.',
    'hero.sub':
      'Performance marketing, web and events for mid-market Mexican and LatAm brands that have already validated their product. You talk to the owners. No middle layers, no vanity metrics.',
    'hero.cta_primary': 'Book a call',
    'hero.cta_secondary': 'Calculate your savings',

    // Métricas Hero
    'metric.roas.label': 'Average ROAS',
    'metric.roas.delta': '+38% vs benchmark',
    'metric.conv.label': 'Conversion',
    'metric.conv.delta': '6-month lift',
    'metric.cac.label': 'CAC',
    'metric.cac.delta': 'average reduction',

    // Footer
    'footer.copyright': '© 2026 btiq digital · Made in Mexico City',
    'footer.updated': 'Updated',
    'footer.privacy': 'Privacy policy',

    // /en landing specific
    'enlanding.spanish_site_title': 'The full site is in Spanish',
    'enlanding.spanish_site_desc':
      'We operate in Mexico, Colombia, Chile and the US-Hispanic market. The full site —services, case studies, process, FAQ and blog— lives in Spanish.',
    'enlanding.spanish_site_cta': 'See Spanish site',
  },
};

export function t(key: string, locale: Locale = DEFAULT_LOCALE): string {
  return dict[locale][key] ?? dict[DEFAULT_LOCALE][key] ?? key;
}

/** Devuelve la URL contraparte en el otro idioma, o '/' si no se sabe. */
export function alternateUrl(currentPath: string, currentLocale: Locale): string {
  if (currentLocale === 'en') return '/';
  return '/en';
}

/** Mes largo en el idioma indicado, para la fecha de "última actualización". */
export function formatLongDate(d: Date, locale: Locale): string {
  const tag = locale === 'en' ? 'en-US' : 'es-MX';
  return d.toLocaleDateString(tag, { year: 'numeric', month: 'long' });
}
