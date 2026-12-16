// Data table central de las 4 páginas de servicio en /servicios/[slug].
// Cada entrada genera: metadata, Service schema, breadcrumb y JSX via el
// componente compartido ServiceDetailPage. Para extender la lista basta
// con agregar un objeto aquí y un file app/servicios/[slug]/page.tsx que
// lo importe.

export type ServicioDetalle = {
  slug: string;
  stage: string;
  title: string;
  claim: string;
  metric: string;
  intro: string;
  incluye: Array<{ nombre: string; detalle: string }>;
  paraQuien: string[];
  // Opcional: sin caso, la página omite la sección.
  casoDestacado?: {
    cliente: string;
    sector: string;
    metrica: string;
    descripcion: string;
  };
  faqs: Array<{ q: string; a: string }>;
};

export const SERVICIOS: ServicioDetalle[] = [
  {
    slug: 'performance-marketing',
    stage: 'Atracción',
    title: 'Performance marketing y medios pagados',
    claim: 'Que tu marca llegue a quien sí compra.',
    metric: '4.8× ROAS promedio',
    intro:
      'Operamos campañas de Meta Ads, Google Ads y TikTok Ads para marcas medianas mexicanas que ya validaron su producto. No hacemos "alcance": medimos ingreso incremental, costo por adquisición y retorno real sobre inversión publicitaria. Nuestro ROAS promedio en cuentas activas es 4.8×, 38% arriba del benchmark de categoría en México.',
    incluye: [
      { nombre: 'Meta Ads (Facebook + Instagram)', detalle: 'campañas Advantage+, creativos dinámicos, audiencias custom y lookalike, remarketing estructurado' },
      { nombre: 'Google Ads', detalle: 'Search, Performance Max, Demand Gen, YouTube, con stack de medición GA4 y conversiones mejoradas' },
      { nombre: 'TikTok Ads', detalle: 'Spark Ads, UGC paid, TikTok Shop ads, creativos nativos' },
      { nombre: 'SEO', detalle: 'posicionamiento orgánico técnico y de contenido, para dejar de depender 100% de pauta' },
      { nombre: 'Contenido & redes orgánicas', detalle: 'editorial, community management, UGC, para alimentar la parte alta del embudo' },
      { nombre: 'Eventos & activaciones B2B', detalle: 'ferias, lanzamientos y activaciones in-person conectadas al embudo digital' },
    ],
    paraQuien: [
      'Marca mediana con producto validado y presupuesto de medios ≥ $100,000 MXN/mes',
      'Equipo interno que ya intentó in-house o con freelancer y necesita escalar con metodología',
      'Marcas que vienen de agencia tradicional y están cansadas de hablar con un AE intermediario',
    ],
    casoDestacado: {
      cliente: 'Vinte',
      sector: 'Vivienda institucional',
      metrica: '$81 → $66',
      descripcion: 'Costo por conversión en Google tras reestructurar campañas por intención de búsqueda — con más volumen de leads, no menos. Engagement 2024-2026.',
    },
    faqs: [
      {
        q: '¿Cuánto cuesta trabajar con btiq en performance marketing?',
        a: 'El retainer mensual arranca desde $35,000 MXN y escala según presupuesto de medios y número de canales. No cobramos % del gasto publicitario — nuestro incentivo está alineado con resultado, no con que gastes más.',
      },
      {
        q: '¿Trabajan solo con Meta y Google o también otros canales?',
        a: 'Operamos en Meta Ads, Google Ads, TikTok Ads y YouTube como stack principal. LinkedIn Ads y Pinterest Ads los sumamos cuando el caso lo pide (B2B puro o retail de nicho).',
      },
      {
        q: '¿Qué tan rápido veo resultados?',
        a: 'La primera campaña está viva en 7-14 días. Lecturas confiables de ROAS en 30-45 días. Escalamiento sostenido a partir del día 60.',
      },
    ],
  },
  {
    slug: 'ecommerce',
    stage: 'Conversión',
    title: 'E-commerce, tiendas en línea y marketplaces',
    claim: 'Tu canal digital que sí vende.',
    metric: '+127% conversión promedio',
    intro:
      'Desarrollamos tiendas en línea en Tiendanube (somos partners oficiales certificados en México) y en Next.js para catálogos más complejos. También operamos ventas en Mercado Libre, Amazon y TikTok Shop como canales complementarios. El objetivo no es solo tener tienda — es que convierta, con un stack de medición y CRO que te dice exactamente dónde se está yendo el tráfico sin comprar.',
    incluye: [
      { nombre: 'Web (Next.js, WordPress, landings)', detalle: 'sitios de alta performance, 90+ Lighthouse, pensados para convertir' },
      { nombre: 'Tiendas Tiendanube', detalle: 'setup completo en 30 días: tema, productos, pagos, envíos, integraciones Meta/Google — como partners certificados' },
      { nombre: 'Marketplaces', detalle: 'Mercado Libre, Amazon, TikTok Shop — rentabilidad producto por producto, no vender por vender' },
      { nombre: 'CRO & Analytics', detalle: 'GA4, Tag Manager, Hotjar, A/B testing estructurado, mapas de fuga por página' },
    ],
    paraQuien: [
      'Marca D2C que ya factura online pero sabe que podría convertir el doble',
      'Negocio mayorista o B2B que quiere abrir canal digital directo sin desarmar lo offline',
      'Operación que vende en 2-4 marketplaces sin saber cuál es realmente rentable',
    ],
    casoDestacado: {
      cliente: 'Continental Moto',
      sector: 'Refacciones moto · vía distribuidor nacional',
      metrica: '0 → 3 canales',
      descripcion: 'De cero presencia digital a sitio propio, catálogo digital de 43 medidas y tres canales listos para vender, en menos de 90 días.',
    },
    faqs: [
      {
        q: '¿En cuánto tiempo lanzamos una Tiendanube desde cero?',
        a: '30 días desde la firma. Incluye setup del tema, alta de productos, configuración de pagos y envíos, integraciones con Meta y Google, y campañas iniciales listas para escalar.',
      },
      {
        q: '¿Pueden migrar mi tienda desde Shopify / WooCommerce / Magento?',
        a: 'Sí. Hacemos migraciones completas desde cualquier plataforma, preservando SEO, URLs, redirects 301, histórico de clientes y órdenes. El tiempo promedio es 4-6 semanas según complejidad.',
      },
      {
        q: '¿Trabajan solo con Tiendanube?',
        a: 'No, Tiendanube es nuestra especialidad porque somos partners certificados en México, pero también operamos Shopify, WooCommerce, Next.js commerce custom y headless cuando el caso lo pide.',
      },
    ],
  },
  {
    slug: 'crm-automatizacion',
    stage: 'Fidelización',
    title: 'CRM, email marketing y automatización',
    claim: 'Convertir clientes en fans que recompran.',
    metric: 'Multi-canal activo',
    intro:
      'Trabajamos con HubSpot como CRM principal y edrone como plataforma de marketing automation para e-commerce. Construimos workflows de email, WhatsApp Business, SMS y remarketing dinámico para que la base de clientes existente genere ingreso recurrente — no solo tráfico nuevo pagado. Es el servicio con mejor ratio costo/beneficio para marcas que ya facturan.',
    incluye: [
      { nombre: 'CRM & arquitectura de datos', detalle: 'HubSpot, segmentación, scoring, lifecycle stages, atribución' },
      { nombre: 'Email marketing', detalle: 'campaigns, newsletters, journeys automatizados, A/B testing de asunto y contenido' },
      { nombre: 'WhatsApp Business', detalle: 'broadcast, chatbots, flows conversacionales, integración con CRM' },
      { nombre: 'Marketing automation para e-commerce', detalle: 'via edrone: abandono de carrito, re-engagement, product recommendations' },
      { nombre: 'Remarketing dinámico multi-canal', detalle: 'Meta + Google + email + WhatsApp coordinados por audience' },
    ],
    paraQuien: [
      'E-commerce con base de clientes ≥ 5,000 contactos que no está trabajando',
      'Marca de servicio con ciclo de venta largo (B2B, educación, salud) que necesita nurturing',
      'Operación que tiene CRM instalado pero no lo está usando para generar ingreso',
    ],
    casoDestacado: {
      cliente: 'Panatta',
      sector: 'Alimentos B2B',
      metrica: '9.77% CTR',
      descripcion: 'Un canal de Google que llevaba un mes sin mostrar un solo anuncio, entregando desde la primera semana con CTR 9.77% tras instalar stack GA4 + GTM desde cero y captación por WhatsApp.',
    },
    faqs: [
      {
        q: '¿Qué herramientas de CRM manejan?',
        a: 'HubSpot como principal (somos partners), edrone para e-commerce específicamente, y nos adaptamos a Klaviyo, Salesforce o ActiveCampaign si tu empresa ya tiene uno instalado.',
      },
      {
        q: '¿Pueden integrar WhatsApp Business con nuestro CRM?',
        a: 'Sí. Hacemos la integración con WhatsApp Business API oficial (via Twilio, 360dialog o Meta directo según caso) conectada al CRM para que cada conversación quede registrada y segmentada.',
      },
      {
        q: '¿Qué ROI esperar de un programa de email marketing?',
        a: 'En nuestros casos activos, email marketing bien segmentado aporta 15-25% del revenue mensual total de un e-commerce, con un ratio de $35-$50 generados por cada $1 invertido en la herramienta.',
      },
    ],
  },
  {
    slug: 'inteligencia-ia',
    stage: 'Inteligencia + IA',
    title: 'Inteligencia de mercado e IA aplicada',
    claim: 'Decidir con datos, no con corazonadas.',
    metric: '6 metodologías propias',
    intro:
      'Área de research estratégico e inteligencia artificial aplicada al marketing. Combinamos metodologías tradicionales (cuali, cuanti, geo-marketing, neuromarketing) con IA generativa y agentes para acelerar research, automatizar análisis de competencia y construir predictivos propios. El objetivo es que las decisiones de inversión en medios y producto no se tomen con instinto, sino con data estructurada.',
    incluye: [
      { nombre: 'Inteligencia de mercado', detalle: 'investigación cuali/cuanti, geo-marketing, neuro, estudios de competencia ad-hoc' },
      { nombre: 'EventScore', detalle: 'metodología propia de evaluación de eventos: pre, durante y post con KPIs cuantificables' },
      { nombre: 'IA aplicada al marketing', detalle: 'automatizaciones, agentes para research y reporting, modelos predictivos de churn y LTV' },
      { nombre: 'Dashboards y data storytelling', detalle: 'Looker Studio, Metabase, dashboards custom conectados a GA4, Ads APIs y CRM' },
      { nombre: 'Auditorías de madurez digital', detalle: 'diagnóstico de stack, procesos y equipo para marcas que necesitan plan de transformación' },
    ],
    paraQuien: [
      'Marca con decisión de inversión importante (lanzamiento, expansión, M&A) que necesita research',
      'Equipo marketing con mucho reporting manual y poco tiempo para analizar',
      'Director de marketing que necesita presentar case al board con data dura',
    ],
    casoDestacado: {
      cliente: 'Continental Moto',
      sector: 'Refacciones moto · vía distribuidor nacional',
      metrica: '0 → 3 canales',
      descripcion: 'De cero presencia digital a sitio propio, catálogo digital de 43 medidas, 3 canales de venta y activación en el Salón Internacional de la Motocicleta, en menos de 90 días.',
    },
    faqs: [
      {
        q: '¿Qué es EventScore?',
        a: 'Metodología propia de btiq para evaluar eventos corporativos y activaciones de marca con KPIs cuantificables. Mide pre-evento (expectativa, pre-registro), durante (engagement, interacciones), y post (lead generation, awareness lift, menciones en medios).',
      },
      {
        q: '¿Cómo usan IA en el día a día de la cuenta?',
        a: 'Para tres cosas: research acelerado (agentes que cruzan fuentes y sacan insights en horas, no semanas), reporting automatizado (dashboards que se narran solos), y optimización predictiva de campañas (modelos que anticipan fatiga creativa y pauses creatives antes de que el CPA suba).',
      },
      {
        q: '¿Hacen estudios de mercado ad-hoc?',
        a: 'Sí. Desde estudios de categoría y competencia (2-4 semanas) hasta investigaciones cuali/cuanti con muestra representativa (6-10 semanas). Cotizamos por scope, no por hora.',
      },
    ],
  },
];

export function getServicioBySlug(slug: string): ServicioDetalle | undefined {
  return SERVICIOS.find((s) => s.slug === slug);
}
