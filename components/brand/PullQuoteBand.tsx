// Banda-cita en amarillo brand con texto negro. Rompe el dark uniforme del
// resto del sitio con un "momento" visual de color saturado. Función: separar
// las secciones de prueba social (Casos) y Partner, y re-reforzar el
// posicionamiento "estamos en tu nómina" con lenguaje declarativo.
//
// Full-width intencional (sin max-w-site) para que la banda ocupe todo el
// viewport y el efecto de ruptura sea total.

export function PullQuoteBand() {
  return (
    <section
      aria-label="btiq en una frase"
      className="relative overflow-hidden"
      style={{ background: 'var(--brand)' }}
    >
      <div className="mx-auto max-w-site px-gut py-[clamp(72px,10vw,140px)]">
        <blockquote
          className="font-serif"
          style={{
            color: '#0d0e0c',
            fontSize: 'clamp(2.25rem, 6vw, 5rem)',
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: '-0.035em',
            textWrap: 'balance',
            maxWidth: '18ch',
          }}
        >
          Hablas con los dueños. <br />
          <span style={{ fontStyle: 'italic', fontWeight: 500 }}>
            Ejecutan los dueños.
          </span>
        </blockquote>
        <div
          className="mt-[clamp(28px,3.5vw,44px)] font-mono uppercase"
          style={{
            color: '#0d0e0c',
            fontSize: '11px',
            letterSpacing: '0.12em',
          }}
        >
          — btiq digital, sin capas intermedias
        </div>
      </div>
    </section>
  );
}
