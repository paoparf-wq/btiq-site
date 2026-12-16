// Cabecera de sección reutilizable. Patrón usado en Servicios, Proceso,
// Nosotros y FAQ: número en mono a la izquierda, título display-l, hairline
// inferior. Extra opcional a la derecha (ej. "90 días" en Proceso); en móvil
// baja a su propia línea para no desbordar la pantalla. Bajo 360px el título se reduce
// porque el marcador amarillo no parte línea.

export function SectionHead({
  number,
  title,
  extra,
}: {
  number: string;
  title: React.ReactNode;
  extra?: React.ReactNode;
}) {
  return (
    <div className="mb-[clamp(34px,5vw,62px)] flex flex-wrap items-baseline gap-x-5 gap-y-3 border-b border-borde pb-[22px] sm:flex-nowrap">
      <span className="font-mono text-[11px] tracking-[0.08em] text-texto-4">
        {number}
      </span>
      <h2 className="min-w-0 flex-1 font-serif text-display-l sm:flex-initial [@media(max-width:359px)]:text-[1.75rem]" style={{ fontWeight: 700 }}>
        {title}
      </h2>
      {extra && (
        <span className="basis-full font-mono text-[11px] uppercase tracking-[0.08em] text-texto-3 sm:ml-auto sm:basis-auto">
          {extra}
        </span>
      )}
    </div>
  );
}
