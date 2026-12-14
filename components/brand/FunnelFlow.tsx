// Diagrama visual del funnel de servicios. Embudo horizontal con 4 segmentos
// trapezoidales de altura decreciente (ATR → CONV → FID → IA), amarillo brand
// con opacidades decrecientes para sugerir "del gran público al insight".
// Cada segmento lleva su code, stage y métrica. Visualización complementa
// las 4 cards detalladas que vienen debajo — aquí se lee el flujo en 3 seg.

type Stage = {
  code: 'ATR' | 'CONV' | 'FID' | 'IA';
  stage: string;
  metric: string;
  opacity: number;
};

const STAGES: Stage[] = [
  { code: 'ATR', stage: 'Atracción', metric: '4.8× ROAS', opacity: 0.95 },
  { code: 'CONV', stage: 'Conversión', metric: '+127% conv.', opacity: 0.75 },
  { code: 'FID', stage: 'Fidelización', metric: 'Multi-canal', opacity: 0.55 },
  { code: 'IA', stage: 'Inteligencia + IA', metric: '6 metodologías', opacity: 0.35 },
];

// Puntos del borde superior del embudo. Diagonal continua desde y=20 hasta
// y=170 en 4 segmentos. Base en y=200.
const TOP_Y = [20, 55, 100, 145, 170];
const SEGMENT_W = 300;
const BASE_Y = 200;

export function FunnelFlow() {
  return (
    <div className="mb-[clamp(32px,4vw,56px)]">
      <svg
        viewBox="0 0 1200 230"
        preserveAspectRatio="none"
        role="img"
        aria-label="Embudo de servicios btiq: Atracción, Conversión, Fidelización, Inteligencia + IA"
        style={{ width: '100%', height: 'clamp(140px, 18vw, 230px)', display: 'block' }}
      >
        {STAGES.map((s, i) => {
          const x1 = i * SEGMENT_W;
          const x2 = (i + 1) * SEGMENT_W;
          const y1 = TOP_Y[i];
          const y2 = TOP_Y[i + 1];
          return (
            <polygon
              key={s.code}
              points={`${x1},${y1} ${x2},${y2} ${x2},${BASE_Y} ${x1},${BASE_Y}`}
              fill="var(--brand)"
              fillOpacity={s.opacity}
            />
          );
        })}
      </svg>

      {/* Labels bajo el embudo */}
      <div className="mt-4 grid grid-cols-4 gap-[1px] overflow-hidden rounded-[8px] border border-borde bg-borde">
        {STAGES.map((s) => (
          <div
            key={s.code}
            className="flex flex-col gap-2 bg-surface-1 px-3 py-[clamp(12px,1.8vw,18px)]"
          >
            <div className="flex items-baseline justify-between gap-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-texto-3">
              <span>{s.code}</span>
              <span className="text-right">{s.metric}</span>
            </div>
            <div
              className="font-serif leading-[1.05]"
              style={{
                fontSize: 'clamp(0.95rem, 1.5vw, 1.25rem)',
                letterSpacing: '-0.02em',
                fontWeight: 700,
              }}
            >
              {s.stage}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
