import { Nav } from '@/components/brand/Nav';
import { Footer } from '@/components/brand/Footer';

// Layout compartido de /blog y /blog/[slug]. Mismo Nav y Footer del home.

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Nav />
      <main>{children}</main>
      <Footer />
    </>
  );
}
