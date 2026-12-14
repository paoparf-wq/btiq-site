import Image from 'next/image';
import { AnimatedMark } from './AnimatedMark';

// Partnership Tiendanube + red extendida. Arriba: grid 2 cols con Tiendanube
// como partner CERTIFICADO (logo oficial, placa). Abajo: sub-bloque "Nuestra
// red" con edrone (wordmark tipográfico porque no hay asset público) y
// Zipnova (SVG oficial descargado de su CDN). Cuando edrone mande su logo
// oficial, sustituir el wordmark por <Image>.

const CAPABILITIES = [
  { title: 'Setup completo', detail: 'Tema · productos · pagos · envíos' },
  { title: 'Integraciones', detail: 'Meta · Google · CRM' },
  { title: 'Migración', detail: 'Desde cualquier plataforma' },
  { title: 'Soporte continuo', detail: 'Mantenimiento + growth' },
];

export function Partner() {
  return (
    <section id="tiendanube" className="border-t border-borde py-[clamp(72px,10vw,140px)]">
      <div className="mx-auto max-w-site px-gut">
        <div className="grid grid-cols-1 items-center gap-[clamp(28px,4vw,60px)] lg:grid-cols-[1.05fr_0.95fr]">
          {/* Izquierda */}
          <div>
            <div className="mono-label">Partner oficial · México</div>
            <h2 className="mt-5 mb-[18px] text-display-l">
              Lanzamos tu tienda en <AnimatedMark>30 días</AnimatedMark>.
            </h2>
            <p className="text-body-l text-texto-2">
              Como partners certificados, configuramos tu e-commerce de punta
              a punta: catálogo, pagos, envíos, integraciones con Meta y
              Google, y campañas listas para escalar.
            </p>

            <div className="mt-7 grid grid-cols-1 gap-px overflow-hidden rounded-[12px] border border-borde bg-borde">
              {CAPABILITIES.map((c) => (
                <div
                  key={c.title}
                  className="flex items-baseline justify-between gap-4 bg-surface-1 px-[18px] py-4"
                >
                  <b
                    className="font-display font-bold"
                    style={{ fontSize: '1.0625rem' }}
                  >
                    {c.title}
                  </b>
                  <span
                    className="text-right font-mono text-[10.5px] uppercase text-texto-3"
                    style={{ letterSpacing: '0.05em' }}
                  >
                    {c.detail}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Derecha — placa clara */}
          <div className="overflow-hidden rounded-[14px] border border-borde bg-surface-1">
            <div
              className="grid place-items-center px-[clamp(28px,4vw,48px)] py-[clamp(38px,5vw,60px)]"
              style={{ background: '#f4f5f0' }}
            >
              <Image
                src="/tiendanube-partners.webp"
                alt="Tiendanube Partners"
                width={340}
                height={100}
                className="h-auto w-full max-w-[340px]"
                priority={false}
              />
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-borde px-[18px] py-4">
              <b
                className="font-display font-bold"
                style={{ fontSize: '1.0625rem' }}
              >
                Partner certificado en México
              </b>
              <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-texto-3">
                Verificado 2026
              </span>
            </div>
          </div>
        </div>

        {/* Sub-bloque: Nuestra red (edrone + Zipnova) */}
        <div className="mt-[clamp(56px,7vw,96px)] border-t border-borde pt-[clamp(40px,5vw,64px)]">
          <div className="mono-label">Nuestra red</div>
          <h3
            className="mt-5 mb-[14px] font-serif"
            style={{
              fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
            }}
          >
            Integraciones que escalan contigo.
          </h3>
          <p className="text-body-l text-texto-2" style={{ maxWidth: '62ch' }}>
            Alianzas comerciales activas para completar el stack e-commerce —
            CRM, automatización y logística. Las integramos nosotros porque
            las conocemos y las sabemos operar.
          </p>

          <div className="mt-[clamp(28px,4vw,44px)] grid grid-cols-1 gap-[clamp(14px,2vw,22px)] md:grid-cols-2">
            {/* edrone — placa clara + wordmark tipográfico */}
            <article className="flex flex-col overflow-hidden rounded-[12px] border border-borde bg-surface-1">
              <div
                className="grid place-items-center px-[clamp(20px,3vw,32px)]"
                style={{ background: '#f4f5f0', minHeight: 140 }}
              >
                <span
                  className="font-serif"
                  style={{
                    fontSize: 'clamp(2.25rem, 4vw, 3rem)',
                    fontWeight: 800,
                    letterSpacing: '-0.035em',
                    lineHeight: 1,
                    color: '#0d0e0c',
                  }}
                >
                  edrone
                </span>
              </div>
              <div className="flex flex-col p-[clamp(20px,2.6vw,28px)]">
                <div className="mono-label">CRM & Marketing Automation</div>
                <p className="mt-3 text-texto-3" style={{ fontSize: '1.0625rem', lineHeight: 1.55 }}>
                  Automatización de email, workflows y segmentación por
                  comportamiento. Lo usamos para que la base de clientes genere
                  ingreso recurrente, no solo tráfico nuevo.
                </p>
              </div>
            </article>

            {/* Zipnova — placa clara + SVG oficial (el texto del logo es #172937, requiere fondo claro) */}
            <article className="flex flex-col overflow-hidden rounded-[12px] border border-borde bg-surface-1">
              <div
                className="grid place-items-center px-[clamp(20px,3vw,32px)]"
                style={{ background: '#f4f5f0', minHeight: 140 }}
              >
                {/* SVG local servido directo, no next/image, para evitar dangerouslyAllowSVG */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/zipnova.svg"
                  alt="Zipnova"
                  width={240}
                  height={38}
                  style={{ maxWidth: 240, height: 'auto' }}
                />
              </div>
              <div className="flex flex-col p-[clamp(20px,2.6vw,28px)]">
                <div className="mono-label">Logística & envíos</div>
                <p className="mt-3 text-texto-3" style={{ fontSize: '1.0625rem', lineHeight: 1.55 }}>
                  Tecnología logística para centralizar paqueterías, automatizar
                  guías y monitorear la operación. Lo integramos cuando el cuello
                  de botella es el fulfillment, no el marketing.
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
