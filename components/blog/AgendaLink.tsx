'use client';

import { events } from '@/lib/analytics';

// Botón final de cada artículo. Registra agenda_click con location "blog"
// para medir en GA4 cuántas llamadas vienen del contenido.

export function AgendaLink() {
  return (
    <a
      href="https://cal.com/btiq-digital/estrategia"
      onClick={() => events.agendaBlogClick()}
      className="inline-flex items-center gap-2 rounded-[8px] bg-brand px-[24px] py-[14px] font-display text-[15px] font-semibold text-base transition-all duration-[220ms] ease-brand hover:-translate-y-0.5 hover:shadow-brand-hover"
    >
      Agenda una llamada de estrategia <span aria-hidden="true">→</span>
    </a>
  );
}
