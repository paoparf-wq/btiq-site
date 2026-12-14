// Ticker de servicios en amarillo brand. Banda full-width con palabras clave
// rotando de derecha a izquierda. Separa "logos pasados" (gris estático) de
// "servicios actuales" (amarillo = acción). Mismo patrón de mask lineal +
// duplicación del track que Logos.tsx, pero con tipografía serif grande en
// var(--brand) para romper la monotonía visual del resto de la página.

const SERVICIOS = [
  'performance',
  'tiendanube',
  'crm',
  'marketplaces',
  'eventos',
  'seo',
  'email',
  'whatsapp',
  'analytics',
  'ia aplicada',
  'dashboards',
  'cro',
];

const WORD_STYLE = {
  fontSize: 'clamp(32px, 5vw, 64px)',
  fontWeight: 800,
  letterSpacing: '-0.025em',
  color: 'var(--brand)',
  lineHeight: 1,
} as const;

export function ServiceTicker() {
  return (
    <section
      aria-label="Servicios btiq"
      className="border-y border-borde py-[clamp(20px,3vw,36px)]"
    >
      <div
        className="marquee overflow-hidden"
        style={{
          WebkitMaskImage:
            'linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent)',
          maskImage:
            'linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent)',
        }}
      >
        <div className="track flex w-max animate-marquee gap-[clamp(28px,4.5vw,64px)] items-baseline">
          {SERVICIOS.map((s) => (
            <span
              key={`a-${s}`}
              className="whitespace-nowrap font-serif italic"
              style={WORD_STYLE}
            >
              {s}
            </span>
          ))}
          {SERVICIOS.map((s) => (
            <span
              key={`b-${s}`}
              aria-hidden="true"
              className="whitespace-nowrap font-serif italic"
              style={WORD_STYLE}
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
