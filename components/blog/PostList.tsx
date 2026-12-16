import Link from 'next/link';
import { formatDate, readingMinutes, type BlogPost } from '@/lib/blog-data';

// Lista de artículos con hairlines. La usan el índice del blog y el bloque
// "Sigue leyendo" al final de cada artículo.

export function PostList({
  posts,
  headingLevel: Heading,
}: {
  posts: BlogPost[];
  headingLevel: 'h2' | 'h3';
}) {
  return (
    <ul className="border-b border-borde">
      {posts.map((p) => (
        <li key={p.slug} className="border-t border-borde">
          <Link
            href={`/blog/${p.slug}`}
            className="group grid gap-x-10 gap-y-3 py-[clamp(24px,3vw,36px)] md:grid-cols-[200px_1fr]"
          >
            <div className="mono-label md:pt-2">
              {p.category}
              <time dateTime={p.date} className="mt-1 block">
                {formatDate(p.date)}
              </time>
            </div>
            <div>
              <Heading
                className="max-w-[30ch] font-serif transition-colors group-hover:text-brand"
                style={{
                  fontSize: 'clamp(1.4rem, 2.4vw, 2rem)',
                  fontWeight: 700,
                  letterSpacing: '-0.02em',
                  lineHeight: 1.15,
                }}
              >
                {p.title}
              </Heading>
              <p
                className="mt-3 text-texto-2"
                style={{ fontSize: '1rem', lineHeight: 1.6, maxWidth: '62ch' }}
              >
                {p.description}
              </p>
              <div className="mono-label mt-4">{readingMinutes(p)} min de lectura</div>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
