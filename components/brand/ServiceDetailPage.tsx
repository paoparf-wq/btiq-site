import Link from 'next/link';
import type { ServicioDetalle } from '@/lib/servicios-data';

// Página de detalle para un servicio individual (/servicios/[slug]). Patrón
// visual consistente con el resto del sitio: hero compacto, bloque "qué
// incluye" en lista hairline, "para quién es" en checks, caso destacado con
// enlace al home, FAQs locales, y CTAs al diagnóstico.

export function ServiceDetailPage({ servicio: s }: { servicio: ServicioDetalle }) {
  return (
    <>
      <section className="border-t border-borde py-[clamp(64px,8vw,120px)]">
        <div className="mx-auto max-w-site px-gut">
          <nav
            aria-label="breadcrumb"
            className="mb-8 font-mono text-[11px] uppercase tracking-[0.08em] text-texto-3"
          >
            <Link href="/" className="transition-colors hover:text-brand">
              Inicio
            </Link>
            <span className="mx-2 text-texto-4" aria-hidden="true">/</span>
            <Link href="/#servicios" className="transition-colors hover:text-brand">
              Servicios
            </Link>
            <span className="mx-2 text-texto-4" aria-hidden="true">/</span>
            <span className="text-texto-2">{s.stage}</span>
          </nav>

          <div className="mono-label">
            {s.stage} · {s.metric}
          </div>
          <h1
            className="mt-5 max-w-[20ch] font-serif"
            style={{
              fontSize: 'clamp(2.25rem, 5vw, 4rem)',
              fontWeight: 800,
              letterSpacing: '-0.035em',
              lineHeight: 1.05,
            }}
          >
            {s.title}
          </h1>
          <p
            className="mt-5 font-serif italic text-texto-2"
            style={{
              fontSize: 'clamp(1.1rem, 1.8vw, 1.5rem)',
              fontWeight: 500,
              maxWidth: '38ch',
            }}
          >
            {s.claim}
          </p>
          <p
            className="mt-[clamp(24px,3vw,36px)] text-texto-2"
            style={{ fontSize: '1.0625rem', lineHeight: 1.6, maxWidth: '62ch' }}
          >
            {s.intro}
          </p>

          <div className="mt-[clamp(32px,4vw,48px)] flex flex-wrap gap-3">
            <a
              href="/#contacto"
              className="inline-flex items-center gap-2 rounded-[8px] bg-brand px-[24px] py-[14px] font-display text-[15px] font-semibold text-base transition-all duration-[220ms] ease-brand hover:-translate-y-0.5 hover:shadow-brand-hover"
            >
              Agenda una llamada <span aria-hidden="true">→</span>
            </a>
            <Link
              href="/cotizador"
              className="inline-flex items-center gap-2 rounded-[8px] border border-borde px-[24px] py-[14px] font-display text-[15px] font-semibold text-texto-1 transition-all duration-[220ms] ease-brand hover:border-borde-hover hover:text-brand"
            >
              Calcula tu ahorro <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Qué incluye */}
      <section className="border-t border-borde py-[clamp(56px,8vw,96px)]">
        <div className="mx-auto max-w-site px-gut">
          <div className="mono-label">Qué incluye</div>
          <h2
            className="mt-4 font-serif"
            style={{
              fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
            }}
          >
            Operamos de punta a punta.
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-[12px] border border-borde bg-borde md:grid-cols-2">
            {s.incluye.map((item) => (
              <div key={item.nombre} className="bg-surface-1 p-[clamp(20px,2.4vw,28px)]">
                <b
                  className="block font-display font-bold text-texto-1"
                  style={{ fontSize: '1.0625rem' }}
                >
                  {item.nombre}
                </b>
                <p
                  className="mt-2 text-texto-3"
                  style={{ fontSize: '0.9375rem', lineHeight: 1.55 }}
                >
                  {item.detalle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Para quién es */}
      <section className="border-t border-borde py-[clamp(56px,8vw,96px)]">
        <div className="mx-auto max-w-site px-gut">
          <div className="mono-label">Para quién es</div>
          <h2
            className="mt-4 font-serif"
            style={{
              fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
            }}
          >
            Este servicio es para ti si…
          </h2>
          <ul className="mt-8 space-y-4" style={{ maxWidth: '62ch' }}>
            {s.paraQuien.map((p) => (
              <li
                key={p}
                className="flex gap-3 text-texto-2"
                style={{ fontSize: '1.0625rem', lineHeight: 1.55 }}
              >
                <span className="shrink-0 pt-1 text-brand" aria-hidden="true">
                  ◆
                </span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Caso destacado */}
      {s.casoDestacado && (
        <section className="border-t border-borde py-[clamp(56px,8vw,96px)]">
          <div className="mx-auto max-w-site px-gut">
            <div className="mono-label">Caso destacado</div>
            <article className="mt-6 rounded-[14px] border border-borde bg-surface-1 p-[clamp(28px,4vw,48px)]">
              <div className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-texto-4">
                {s.casoDestacado.sector}
              </div>
              <h3
                className="mt-3 font-serif"
                style={{
                  fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                }}
              >
                {s.casoDestacado.cliente}
              </h3>
              <div
                className="mt-6 font-display font-bold leading-none"
                style={{
                  fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
                  letterSpacing: '-0.035em',
                }}
              >
                {s.casoDestacado.metrica}
              </div>
              <p
                className="mt-4 text-texto-2"
                style={{ fontSize: '1.0625rem', lineHeight: 1.55, maxWidth: '62ch' }}
              >
                {s.casoDestacado.descripcion}
              </p>
              <Link
                href="/#casos"
                className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-texto-3 transition-colors hover:text-brand"
              >
                Ver más casos <span aria-hidden="true">→</span>
              </Link>
            </article>
          </div>
        </section>
      )}

      {/* FAQs */}
      <section className="border-t border-borde py-[clamp(56px,8vw,96px)]">
        <div className="mx-auto max-w-site px-gut">
          <div className="mono-label">Preguntas frecuentes</div>
          <h2
            className="mt-4 font-serif"
            style={{
              fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
            }}
          >
            Lo que nos preguntan de {s.stage.toLowerCase()}.
          </h2>
          <div className="mt-8 border-t border-borde">
            {s.faqs.map((f, i) => (
              <details
                key={f.q}
                open={i === 0}
                className="group border-b border-borde"
              >
                <summary
                  className="flex cursor-pointer list-none items-center justify-between gap-6 py-[22px] font-display font-bold text-texto-1 transition-colors hover:text-texto-2"
                  style={{ fontSize: '1.0625rem', letterSpacing: '-0.01em' }}
                >
                  {f.q}
                  <i
                    aria-hidden="true"
                    className="shrink-0 font-mono text-[15px] not-italic text-texto-3 transition-all duration-[250ms] group-open:rotate-45 group-open:text-brand"
                  >
                    +
                  </i>
                </summary>
                <p
                  className="max-w-[70ch] pb-6 text-texto-2"
                  style={{ fontSize: '0.9375rem', lineHeight: 1.62 }}
                >
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="border-t border-borde py-[clamp(64px,8vw,120px)]">
        <div className="mx-auto max-w-site px-gut">
          <h2
            className="font-serif"
            style={{
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              fontWeight: 800,
              letterSpacing: '-0.035em',
              lineHeight: 1.05,
              maxWidth: '20ch',
            }}
          >
            ¿Arrancamos con el diagnóstico?
          </h2>
          <p
            className="mt-5 text-texto-2"
            style={{ fontSize: '1.0625rem', lineHeight: 1.55, maxWidth: '58ch' }}
          >
            Sin costo. Te mandamos auditoría, benchmark de categoría y
            roadmap a 90 días antes de que gastes el primer peso.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="/#contacto"
              className="inline-flex items-center gap-2 rounded-[8px] bg-brand px-[24px] py-[14px] font-display text-[15px] font-semibold text-base transition-all duration-[220ms] ease-brand hover:-translate-y-0.5 hover:shadow-brand-hover"
            >
              Agenda una llamada <span aria-hidden="true">→</span>
            </a>
            <Link
              href="/diagnostico"
              className="inline-flex items-center gap-2 rounded-[8px] border border-borde px-[24px] py-[14px] font-display text-[15px] font-semibold text-texto-1 transition-all duration-[220ms] ease-brand hover:border-borde-hover hover:text-brand"
            >
              Ver el diagnóstico <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
