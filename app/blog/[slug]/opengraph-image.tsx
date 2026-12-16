import { ImageResponse } from 'next/og';
import { notFound } from 'next/navigation';
import { getPublishedPost } from '@/lib/blog-data';

// Imagen que se ve al compartir un artículo en LinkedIn, WhatsApp o Slack.
// Misma línea que la del home: fondo negro, título grande, logo discreto.

export const dynamic = 'force-dynamic';
export const alt = 'Artículo del blog de btiq digital';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image({ params }: { params: { slug: string } }) {
  const post = getPublishedPost(params.slug);
  if (!post) notFound();
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px',
          background: '#0d0e0c',
          color: '#f4f5f0',
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, color: '#ede04a' }}>
          {post.category}
        </div>
        <div
          style={{
            display: 'flex',
            fontSize: 70,
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
          }}
        >
          {post.title}
        </div>
        <div style={{ display: 'flex', fontSize: 28 }}>
          btiq<span style={{ color: '#989995' }}>/digital</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
