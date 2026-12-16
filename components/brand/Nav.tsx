'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Logo } from './Logo';
import { events } from '@/lib/analytics';
import { tokens } from '@/lib/tokens';
import { t, type Locale } from '@/lib/i18n';

// Nav sticky del home, /servicios y /blog. Los links llevan "/" antes del
// ancla para que funcionen también fuera del home. Bajo lg (1024px) se
// ocultan links + CTA de nav y aparece hamburguesa 40x40 que abre panel
// fullscreen (#mnav). Cierra con Escape, al tocar un link o al re-clickear
// la hamburguesa. Bloquea el scroll del body mientras está abierto (clase
// mopen).
//
// Prop `locale` default 'es'. En /en se pasa 'en' y los labels + CTA se
// traducen. El switcher ES/EN aparece al lado del CTA en desktop.

type NavLink = { href: string; key: string };

const LINKS: NavLink[] = [
  { href: '/#servicios', key: 'nav.servicios' },
  { href: '/#tiendanube', key: 'nav.tiendanube' },
  { href: '/#proceso', key: 'nav.proceso' },
  { href: '/#nosotros', key: 'nav.nosotros' },
  { href: '/#faq', key: 'nav.faq' },
  { href: '/blog', key: 'nav.blog' },
];

export function Nav({ locale = 'es' }: { locale?: Locale }) {
  const [open, setOpen] = useState(false);
  const otherLocale: Locale = locale === 'en' ? 'es' : 'en';
  const otherLocaleHref = locale === 'en' ? '/' : '/en';

  useEffect(() => {
    if (open) document.body.classList.add('mopen');
    else document.body.classList.remove('mopen');
    return () => document.body.classList.remove('mopen');
  }, [open]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  function handleAgendaClick() {
    events.agendaHeaderClick();
  }

  return (
    <>
      <header
        className="sticky top-0 z-[120] border-b border-borde"
        style={{
          background: 'color-mix(in oklab, var(--base) 86%, transparent)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
        }}
      >
        <div className="mx-auto flex h-[66px] max-w-site items-center justify-between px-gut">
          <Link href={locale === 'en' ? '/en' : '/'} aria-label={t('nav.site_name', locale)}>
            <Logo />
          </Link>

          <nav
            aria-label={t('nav.sections', locale)}
            className="hidden gap-[26px] lg:flex"
          >
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="font-display text-[14px] font-medium text-texto-2 transition-colors hover:text-texto-1"
              >
                {t(l.key, locale)}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-[14px] lg:flex">
            <Link
              href={otherLocaleHref}
              aria-label={`${t('nav.switch_label', locale)}: ${otherLocale.toUpperCase()}`}
              className="font-mono text-[11px] uppercase tracking-[0.08em] text-texto-3 transition-colors hover:text-texto-1"
            >
              {otherLocale.toUpperCase()}
            </Link>
            <a
              href={locale === 'en' ? 'mailto:paola@btiq.mx' : '/#contacto'}
              onClick={handleAgendaClick}
              className="inline-flex items-center gap-2 rounded-[8px] bg-brand px-[22px] py-[13px] font-display text-[14px] font-semibold text-base transition-all ease-brand duration-[220ms] hover:-translate-y-0.5 hover:shadow-brand-hover"
            >
              {t('nav.cta', locale)} <span aria-hidden="true">→</span>
            </a>
          </div>

          {/* Hamburguesa — visible bajo lg */}
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? t('nav.menu_close', locale) : t('nav.menu_open', locale)}
            aria-expanded={open}
            aria-controls="mnav"
            className="burger flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-lg border border-borde bg-transparent p-0 lg:hidden"
          >
            <span
              className={`block h-[1.5px] w-4 bg-texto-1 transition-all duration-300 ease-brand ${
                open ? 'translate-y-[6.5px] rotate-45' : ''
              }`}
            />
            <span
              className={`block h-[1.5px] w-4 bg-texto-1 transition-opacity duration-200 ${
                open ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-[1.5px] w-4 bg-texto-1 transition-all duration-300 ease-brand ${
                open ? '-translate-y-[6.5px] -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </header>

      {/* Panel móvil fullscreen */}
      <div
        id="mnav"
        className={`fixed inset-x-0 bottom-0 top-[66px] z-[119] flex flex-col justify-between gap-6 overflow-y-auto bg-base px-gut transition-all duration-[280ms] ease-brand lg:hidden ${
          open
            ? 'opacity-100 visible translate-y-0'
            : 'opacity-0 invisible -translate-y-2 pointer-events-none'
        }`}
      >
        <div className="mt-2 flex flex-col">
          {LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex items-baseline justify-between border-b border-borde py-[clamp(12px,2.2vh,20px)] font-display font-bold leading-none text-texto-1"
              style={{
                fontSize: 'clamp(1.5rem, 7vw, 2.25rem)',
                letterSpacing: '-0.03em',
              }}
            >
              {t(l.key, locale)}
              <i
                aria-hidden="true"
                className="font-mono text-[11px] not-italic uppercase tracking-[0.08em] text-texto-4"
              >
                0{i + 1}
              </i>
            </a>
          ))}
          <Link
            href={otherLocaleHref}
            onClick={() => setOpen(false)}
            className="flex items-baseline justify-between border-b border-borde py-[clamp(12px,2.2vh,20px)] font-display font-bold leading-none text-texto-2"
            style={{
              fontSize: 'clamp(1.5rem, 7vw, 2.25rem)',
              letterSpacing: '-0.03em',
            }}
          >
            {otherLocale.toUpperCase()}
            <i
              aria-hidden="true"
              className="font-mono text-[11px] not-italic uppercase tracking-[0.08em] text-texto-4"
            >
              {t('nav.switch_label', locale)}
            </i>
          </Link>
        </div>
        <div className="flex-none space-y-3.5 pb-5">
          <a
            href={locale === 'en' ? 'mailto:paola@btiq.mx' : '/#contacto'}
            onClick={() => {
              setOpen(false);
              handleAgendaClick();
            }}
            className="flex w-full items-center justify-center gap-2 rounded-[8px] bg-brand px-[22px] py-[15px] font-display text-[15px] font-semibold text-base"
          >
            {t('nav.cta', locale)} <span aria-hidden="true">→</span>
          </a>
          <div className="text-center mono-label">
            {tokens.contact.email} · {tokens.contact.whatsapp}
          </div>
        </div>
      </div>
    </>
  );
}
