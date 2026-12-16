// BreadcrumbList schema.org — JSON-LD only, sin UI. Lo importa cada
// layout de ruta interna (/cotizador, /diagnostico) para que Google muestre
// migas de pan en resultados de búsqueda y los LLMs entiendan la jerarquía
// del sitio. No renderiza breadcrumbs visibles — eso sería duplicación
// con la Nav principal.

type Crumb = {
  name: string;
  url: string;
};

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: c.url,
    })),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
