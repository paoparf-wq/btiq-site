import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { marked } from 'marked';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { AgendaLink } from '@/components/blog/AgendaLink';
import { PostList } from '@/components/blog/PostList';
import {
  formatDate,
  getPublishedPost,
  getPublishedPosts,
  publishDate,
  readingMinutes,
} from '@/lib/blog-data';
import { tokens } from '@/lib/tokens';
import './article.css';

// /blog/[slug]. El texto vive en content/blog/*.md y la ficha de cada
// artículo en lib/blog-data.ts.

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? 'https://btiq.mx';

// Se genera en cada visita. Con páginas estáticas, un 404 visto antes de la
// fecha de publicación se queda en caché y el artículo nunca aparece.
export const dynamic = 'force-dynamic';

type Props = { params: { slug: string } };

export function generateMetadata({ params }: Props): Metadata {
  const post = getPublishedPost(params.slug);
  if (!post) return {};
  const canonical = `${SITE_URL}/blog/${post.slug}`;
  return {
    title: post.metaTitle,
    description: post.description,
    authors: [{ name: 'Paola Parra', url: tokens.contact.linkedin }],
    alternates: { canonical },
    openGraph: {
      title: post.title,
      description: post.description,
      url: canonical,
      siteName: 'btiq digital',
      locale: 'es_MX',
      type: 'article',
      publishedTime: publishDate(post).toISOString(),
      authors: ['Paola Parra'],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
    },
    robots: { index: true, follow: true },
  };
}

export default function BlogPostPage({ params }: Props) {
  const post = getPublishedPost(params.slug);
  if (!post) notFound();

  const canonical = `${SITE_URL}/blog/${post.slug}`;
  const related = getPublishedPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  // Las tablas van en un contenedor con scroll para que no rompan el móvil.
  const html = marked
    .parse(post.body, { async: false })
    .replaceAll('<table>', '<div class="table-scroll" tabindex="0"><table>')
    .replaceAll('</table>', '</table></div>');

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${canonical}#article`,
    headline: post.title,
    description: post.description,
    image: `${canonical}/opengraph-image`,
    datePublished: publishDate(post).toISOString(),
    dateModified: post.updated
      ? `${post.updated}T09:00:00-06:00`
      : publishDate(post).toISOString(),
    inLanguage: 'es-MX',
    mainEntityOfPage: canonical,
    author: {
      '@type': 'Person',
      name: 'Paola Parra',
      jobTitle: 'Digital Marketing Director',
      url: tokens.contact.linkedin,
    },
    publisher: { '@id': `${SITE_URL}/#organization` },
  };

  return (
    <>
      <Breadcrumbs
        items={[
          { name: 'Inicio', url: SITE_URL },
          { name: 'Blog', url: `${SITE_URL}/blog` },
          { name: post.title, url: canonical },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />

      <article className="mx-auto max-w-[46rem] px-gut py-[clamp(48px,7vw,96px)]">
        <nav aria-label="breadcrumb" className="mono-label">
          <Link href="/blog" className="transition-colors hover:text-brand">
            Blog
          </Link>
          <span className="mx-2" aria-hidden="true">/</span>
          <span>{post.category}</span>
        </nav>
        <h1
          className="mt-6 font-serif"
          style={{
            fontSize: 'clamp(2.1rem, 4.6vw, 3.4rem)',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            lineHeight: 1.08,
            textWrap: 'balance',
          }}
        >
          {post.title}
        </h1>
        <div className="mt-7 border-b border-borde pb-7 text-[0.9375rem] text-texto-2">
          Por{' '}
          <a
            href={tokens.contact.linkedin}
            className="text-texto-1 underline decoration-borde-hover underline-offset-4 transition-colors hover:text-brand"
          >
            Paola Parra
          </a>
          , fundadora de btiq digital
          <div className="mono-label mt-2">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span className="mx-2" aria-hidden="true">·</span>
            {readingMinutes(post)} min de lectura
          </div>
        </div>

        <div className="article mt-9" dangerouslySetInnerHTML={{ __html: html }} />

        <div className="mt-9">
          <AgendaLink />
        </div>
      </article>

      {related.length > 0 && (
        <section className="border-t border-borde py-[clamp(48px,7vw,88px)]">
          <div className="mx-auto max-w-site px-gut">
            <h2 className="mb-8 font-serif text-display-m">Sigue leyendo</h2>
            <PostList posts={related} headingLevel="h3" />
          </div>
        </section>
      )}
    </>
  );
}
