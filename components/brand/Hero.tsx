'use client';

import Link from 'next/link';
import { AnimatedNumber } from '@/components/ui/animated-number';
import { AnimatedMark } from './AnimatedMark';
import { events } from '@/lib/analytics';
import { t, type Locale } from '@/lib/i18n';

// Hero — dirección Nómina × Marcador.
// H1: "No somos tu agencia. Estamos en tu nómina." con .mk highlight amarillo
// sobre "nómina". Métricas cuentan de 0 al valor al entrar en viewport.
// Glow radial del brand al 12% anclado abajo-derecha del bloque.
//
// Prop `locale` default 'es'. En /en el H1 cambia a "payroll" (misma
// mecánica del highlight amarillo) y las métricas usan labels EN. El
// CTA secundario siempre apunta a /cotizador (solo ES por ahora).

const METRIC_KEYS = [
  {
    value: 4.8,
    precision: 1,
    suffix: '×',
    labelKey: 'metric.roas.label',
    deltaKey: 'metric.roas.delta',
    prefix: '',
  },
  {
    value: 127,
    precision: 0,
    suffix: '%',
    prefix: '+',
    labelKey: 'metric.conv.label',
    deltaKey: 'metric.conv.delta',
  },
  {
    value: -38,
    precision: 0,
    suffix: '%',
    // Signo menos tipográfico U+2212 se aplica en format().
    labelKey: 'metric.cac.label',
    deltaKey: 'metric.cac.delta',
    prefix: '',
  },
] as const;

// Métrica numérica. El spring de AnimatedNumber se inicializa en el valor
// final, así el número correcto se pinta desde el primer frame. Antes
// gateábamos con useInView para animar de 0 al target, pero en producción
// el observer no disparaba y las 3 métricas quedaban clavadas en 0 — un
// dato roto es peor que una animación perdida.
function CountUp({
  value,
  precision,
  suffix,
  prefix = '',
}: {
  value: number;
  precision: number;
  suffix: string;
  prefix?: string;
}) {
  return (
    <span className="tabular-nums">
      <AnimatedNumber
        value={value}
        precision={precision}
        mass={1}
        stiffness={32}
        damping={20}
        format={(n) => {
          // Signo menos tipográfico U+2212 (no guion) para números negativos.
          const abs = Math.abs(n).toFixed(precision);
          if (n < 0) return `−${abs}${suffix}`;
          return `${prefix}${abs}${suffix}`;
        }}
      />
    </span>
  );
}

export function Hero({ locale = 'es' }: { locale?: Locale }) {
  function handlePrimaryClick() {
    events.agendaHeroClick();
  }

  const primaryHref = locale === 'en' ? 'mailto:paola@btiq.mx' : '#contacto';
  const secondaryHref = locale === 'en' ? '/' : '/cotizador';

  return (
    <section className="relative overflow-hidden pt-[clamp(76px,11vw,150px)] pb-[clamp(56px,7vw,96px)]">
      {/* Glow radial del brand */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-[120%]"
        style={{
          inset: 'auto -10% -40% 20%',
          background:
            'radial-gradient(50% 60% at 50% 100%, var(--glow), transparent 72%)',
        }}
      />

      <div className="relative mx-auto max-w-site px-gut">
        {/* Eyebrow */}
        <div className="mb-[clamp(24px,4vw,40px)] flex items-center gap-[14px]">
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-texto-3">
            {t('hero.eyebrow_vertical', locale)}
          </span>
          <span
            aria-hidden="true"
            className="block h-1 w-1 rounded-full bg-texto-4"
          />
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-texto-3">
            {t('hero.eyebrow_city', locale)}
          </span>
          <span
            aria-hidden="true"
            className="block h-1 w-1 rounded-full bg-texto-4"
          />
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-texto-3">
            {t('hero.eyebrow_metric', locale)}
          </span>
        </div>

        <h1 id="hero-claim" className="max-w-[17ch] font-serif text-display-xl" style={{ fontWeight: 800 }}>
          {t('hero.h1_before_mark', locale)}{' '}
          <AnimatedMark>{t('hero.h1_mark', locale)}</AnimatedMark>
          {t('hero.h1_after_mark', locale)}
        </h1>

        <p
          className="mt-[clamp(24px,3vw,34px)] max-w-[54ch] text-texto-2"
          style={{
            fontSize: 'clamp(1rem, 1.35vw, 1.1875rem)',
            lineHeight: 1.58,
          }}
        >
          {t('hero.sub', locale)}
        </p>

        <div className="mt-[clamp(30px,4vw,44px)] flex flex-wrap gap-3">
          <a
            href={primaryHref}
            onClick={handlePrimaryClick}
            className="inline-flex items-center gap-2 rounded-[8px] bg-brand px-[24px] py-[14px] font-display text-[15px] font-semibold text-base transition-all ease-brand duration-[220ms] hover:-translate-y-0.5 hover:shadow-brand-hover"
          >
            {t('hero.cta_primary', locale)} <span aria-hidden="true">→</span>
          </a>
          <Link
            href={secondaryHref}
            className="inline-flex items-center gap-2 rounded-[8px] border border-borde bg-transparent px-[24px] py-[14px] font-display text-[15px] font-semibold text-texto-2 transition-colors duration-[220ms] hover:border-texto-4 hover:text-texto-1"
          >
            {t('hero.cta_secondary', locale)} <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Métricas — grid 3 cols con hairlines internos via gap:1px sobre borde */}
        <div
          className="mt-[clamp(52px,7vw,88px)] grid grid-cols-1 gap-px overflow-hidden rounded-[12px] border border-borde bg-borde lg:grid-cols-3"
        >
          {METRIC_KEYS.map((m) => (
            <div
              key={m.labelKey}
              className="bg-surface-1 p-[clamp(22px,3vw,32px)]"
            >
              <strong
                className="block font-display font-bold text-texto-1"
                style={{
                  fontSize: 'clamp(2.2rem, 4.6vw, 3.5rem)',
                  lineHeight: 0.92,
                  letterSpacing: '-0.03em',
                }}
              >
                <CountUp
                  value={m.value}
                  precision={m.precision}
                  suffix={m.suffix}
                  prefix={m.prefix}
                />
              </strong>
              <div className="mt-3.5 font-mono text-[11px] uppercase tracking-[0.08em] text-texto-3">
                {t(m.labelKey, locale)}
              </div>
              <div
                className="mt-[5px] font-mono text-[11px] text-texto-4"
                style={{ letterSpacing: '0.04em' }}
              >
                {t(m.deltaKey, locale)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
