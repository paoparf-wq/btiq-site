import { Nav } from '@/components/brand/Nav';
import { Footer } from '@/components/brand/Footer';

// Layout compartido para las 4 páginas /servicios/[slug]. Reusa Nav y
// Footer del home para mantener consistencia visual y de navegación.

export default function ServiciosLayout({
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
