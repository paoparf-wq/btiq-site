import { Nav } from '@/components/brand/Nav';
import { Footer } from '@/components/brand/Footer';
import { Hero } from '@/components/brand/Hero';
import { Logos } from '@/components/brand/Logos';
import { ServiceTicker } from '@/components/brand/ServiceTicker';
import { Casos } from '@/components/brand/Casos';
import { Services } from '@/components/brand/Services';
import { Partner } from '@/components/brand/Partner';
import { PullQuoteBand } from '@/components/brand/PullQuoteBand';
import { Process } from '@/components/brand/Process';
import { Why } from '@/components/brand/Why';
import { Faq } from '@/components/brand/Faq';
import { ContactForm } from '@/components/brand/ContactForm';
import { SectionReveal } from '@/components/brand/SectionReveal';

// Home — dirección "Nómina × Marcador" (dirección A del handoff aprobado).
// Orden estricto: hero → prueba social → servicios → Tiendanube → proceso →
// nosotros+fundadora → FAQ → contacto. Cada sección post-hero envuelta en
// SectionReveal (fade+slide al entrar en viewport, una vez).

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <SectionReveal>
          <Logos />
        </SectionReveal>
        <ServiceTicker />
        <SectionReveal>
          <Services />
        </SectionReveal>
        <SectionReveal>
          <Casos />
        </SectionReveal>
        <SectionReveal>
          <PullQuoteBand />
        </SectionReveal>
        <SectionReveal>
          <Partner />
        </SectionReveal>
        <SectionReveal>
          <Process />
        </SectionReveal>
        <SectionReveal>
          <Why />
        </SectionReveal>
        <SectionReveal>
          <Faq />
        </SectionReveal>
        <SectionReveal>
          <ContactForm />
        </SectionReveal>
      </main>
      <Footer />
    </>
  );
}
