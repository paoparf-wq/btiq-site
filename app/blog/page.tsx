import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { PostList } from '@/components/blog/PostList';
import { getPublishedPosts } from '@/lib/blog-data';

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://btiq.mx';

const TITLE = 'Blog de e-commerce y pauta digital | btiq digital';
const DESCRIPTION =
  'Guías para marcas que ya venden en México: Tiendanube, pauta rentable, leads y marketplaces. Con números en pesos y sin métricas que no venden.';

// Se regenera cada hora para que los artículos programados aparezcan solos.
export const revalidate = 3600;

export function generateMetadata(): Metadata {
  return {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: `${SITE_URL}/blog` },
    openGraph: {
      title: TITLE,
      description: DESCRIPTION,
      url: `${SITE_URL}/blog`,
      siteName: 'btiq digital',
      locale: 'es_MX',
      type: 'website',
      images: ['/opengraph-image'],
    },
    twitter: {
      card: 'summary_large_image',
      title: TITLE,
      description: DESCRIPTION,
    },
    // Sin artículos todavía no hay nada que indexar.
    robots: { index: getPublishedPosts().length > 0, follow: true },
  };
}

export default function BlogPage() {
  const posts = getPublishedPosts();
  return (
    <>
      <Breadcrumbs
        items={[
          { name: 'Inicio', url: SITE_URL },
          { name: 'Blog', url: `${SITE_URL}/blog` },
        ]}
      />
      <section className="py-[clamp(56px,8vw,112px)]">
        <div className="mx-auto max-w-site px-gut">
          <div className="mono-label">Blog</div>
          <h1
            className="mt-5 max-w-[18ch] font-serif"
            style={{
              fontSize: 'clamp(2.25rem, 5vw, 4rem)',
              fontWeight: 800,
              letterSpacing: '-0.035em',
              lineHeight: 1.05,
            }}
          >
            Números claros para vender más.
          </h1>
          <p
            className="mt-6 text-texto-2"
            style={{ fontSize: '1.0625rem', lineHeight: 1.6, maxWidth: '58ch' }}
          >
            Guías para marcas que ya venden y quieren decidir mejor sobre su
            tienda, su pauta y sus canales.
          </p>
          <div className="mt-[clamp(40px,6vw,72px)]">
            {posts.length > 0 ? (
              <PostList posts={posts} headingLevel="h2" />
            ) : (
              <p className="border-t border-borde pt-8 text-texto-2">
                Muy pronto publicamos el primer artículo.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
