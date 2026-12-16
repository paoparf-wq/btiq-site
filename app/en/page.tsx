import Link from 'next/link';
import { Nav } from '@/components/brand/Nav';
import { Hero } from '@/components/brand/Hero';
import { Footer } from '@/components/brand/Footer';
import { t } from '@/lib/i18n';

// Landing /en. MVP: Nav + Hero + sección de invite al sitio ES completo
// + Footer. Los demás componentes del home (Services, Casos, Partner,
// Process, Casos, FAQ, ContactForm) viven solo en ES por ahora. El Nav
// y Footer cambian a EN labels; el Hero muestra el H1 traducido
// ("We're on your payroll") con el mismo highlight amarillo.
//
// El CTA principal en EN va a mailto:paola@btiq.mx porque /diagnostico
// y /cotizador están solo en español y abrirlos directo daría una
// mala primera impresión EN. Al tener lead en inglés, Paola responde
// bilingüe.

const LOCALE = 'en' as const;

export default function EnHome() {
  return (
    <>
      <Nav locale={LOCALE} />
      <main>
        <Hero locale={LOCALE} />

        {/* Invite al sitio ES completo — honesto sobre que el site live en ES */}
        <section className="border-t border-borde py-[clamp(48px,7vw,80px)]">
          <div className="mx-auto max-w-site px-gut">
            <div className="rounded-[14px] border border-borde bg-surface-1 p-[clamp(32px,5vw,56px)]">
              <div className="mono-label mb-4">EN · ES</div>
              <h2
                className="font-serif text-texto-1"
                style={{
                  fontSize: 'clamp(1.75rem, 3.6vw, 2.6rem)',
                  fontWeight: 800,
                  letterSpacing: '-0.025em',
                  lineHeight: 1.08,
                  maxWidth: '26ch',
                }}
              >
                {t('enlanding.spanish_site_title', LOCALE)}
              </h2>
              <p
                className="mt-[clamp(18px,2.4vw,28px)] max-w-[60ch] text-texto-2"
                style={{
                  fontSize: 'clamp(1rem, 1.3vw, 1.15rem)',
                  lineHeight: 1.58,
                }}
              >
                {t('enlanding.spanish_site_desc', LOCALE)}
              </p>
              <div className="mt-[clamp(28px,3vw,36px)] flex flex-wrap gap-3">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-[8px] border border-borde bg-transparent px-[22px] py-[13px] font-display text-[14px] font-semibold text-texto-1 transition-colors duration-[220ms] hover:border-brand"
                >
                  {t('enlanding.spanish_site_cta', LOCALE)}{' '}
                  <span aria-hidden="true">→</span>
                </Link>
                <a
                  href="mailto:paola@btiq.mx?subject=Project%20inquiry%20from%20btiq.mx%2Fen"
                  className="inline-flex items-center gap-2 rounded-[8px] bg-brand px-[22px] py-[13px] font-display text-[14px] font-semibold text-base transition-all ease-brand duration-[220ms] hover:-translate-y-0.5 hover:shadow-brand-hover"
                >
                  {t('nav.cta', LOCALE)} <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer locale={LOCALE} />
    </>
  );
}
