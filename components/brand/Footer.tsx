import Link from 'next/link';
import { Logo } from './Logo';
import { t, formatLongDate, type Locale } from '@/lib/i18n';

// Footer del home nuevo. Hairline superior, padding vertical 40px, 3
// bloques en línea (logo · copyright · link privacidad). Todo en mono-label
// según handoff.
//
// LAST_UPDATED se calcula en build-time (el componente es server-rendered
// estático). Señala frescura a Google y a LLMs — contenido actualizado
// recientemente rankea mejor y es citado con más frecuencia.
//
// Prop `locale` default 'es'. En /en cambia el mes largo a formato EN-US
// y los labels del copy a inglés. El aviso de privacidad se queda en ES
// porque es documento legal mexicano.

export function Footer({ locale = 'es' }: { locale?: Locale }) {
  const lastUpdated = formatLongDate(new Date(), locale);
  const homeHref = locale === 'en' ? '/en' : '/';
  return (
    <footer className="border-t border-borde py-10">
      <div className="mx-auto flex max-w-site flex-wrap items-center justify-between gap-y-4 gap-x-8 px-gut">
        <Link href={homeHref} aria-label={t('nav.site_name', locale)}>
          <Logo />
        </Link>
        <div className="font-mono text-[11px] uppercase tracking-[0.08em] text-texto-3">
          {t('footer.copyright', locale)}
          <span className="mx-2 text-texto-4" aria-hidden="true">·</span>
          <time className="text-texto-4">
            {t('footer.updated', locale)}: {lastUpdated}
          </time>
        </div>
        <div className="font-mono text-[11px] uppercase tracking-[0.08em]">
          <a
            href="/aviso-de-privacidad"
            className="text-texto-3 transition-colors hover:text-brand"
          >
            {t('footer.privacy', locale)}
          </a>
        </div>
      </div>
    </footer>
  );
}
