import { ArrowRight } from 'lucide-react';
import Container from '../../components/layout/Container';
import Section from '../../components/layout/Section';
import SectionHeading from '../../components/layout/SectionHeading';

export default function WhoWeAreSection() {
  const scrollToPhilosophy = (e) => {
    e.preventDefault();
    const el = document.getElementById('philosophy');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <Section id="who-we-are" bg="cream" className="py-20 sm:py-28 xl:pb-[72px]">
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 xl:grid-cols-[195px_1fr] xl:gap-[30px]">
          <div className="lg:col-span-3 xl:col-span-1 xl:pt-[52px]">
            <SectionHeading eyebrow="01 — WHO WE ARE" />
          </div>
          <div className="lg:col-span-9 xl:col-span-1">
            <h2 data-anim="heading" className="font-display text-3xl font-bold tracking-[0.02em] uppercase leading-[1.12] text-ink sm:text-4xl lg:text-[43px] xl:max-w-[970px] xl:leading-[47px]">
              A LEGACY BUILT ON TRUST, QUALITY AND A DEEP UNDERSTANDING OF{' '}
              <span className="text-brand-blue">EVOLVING LIFESTYLES.</span>
            </h2>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:mt-16 lg:grid-cols-12 xl:grid-cols-[195px_480px_1fr] xl:gap-[30px]">
          <div className="lg:col-span-3 xl:col-span-1">
            <a data-anim="up"
              href="/about"
              onClick={scrollToPhilosophy}
              className="inline-flex items-center gap-3 border-b border-ink/30 pb-2 text-xs font-medium tracking-[0.04em] text-ink transition-colors hover:border-brand-blue hover:text-brand-blue"
            >
              <span>Read our story</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div data-anim="up" className="space-y-5 text-sm font-light leading-relaxed text-muted sm:text-[15px] lg:col-span-4 xl:col-span-1 xl:text-[14px] xl:leading-6">
            <p>
              With over three decades of experience, Ram India Corp has delivered residential and
              mixed-use developments across growing urban markets — creating spaces designed around
              people, functionality and long-term value.
            </p>
            <p>
              With every new development, we continue to evolve, bringing together experience,
              thoughtful planning, responsible use of resources and a future-focused approach.
              Sustainability is at the core of this evolution.
            </p>
          </div>

          <div className="lg:col-span-5 xl:col-span-1 xl:ml-[60px]">
            <figure data-anim="reveal">
              <img
                src="/images/blueprint-planning.webp"
                srcSet="/images/blueprint-planning-sm.webp 640w, /images/blueprint-planning.webp 1000w"
                sizes="(max-width: 1024px) 100vw, 40vw"
                width={1000}
                height={1250}
                loading="lazy"
                alt="3D architectural wireframe and construction blueprint with safety helmets"
                className="aspect-[16/10] w-full object-cover xl:aspect-[465/345]"
              />
              <figcaption className="mt-3 text-[10px] font-medium tracking-[0.2em] text-muted uppercase">
                THOUGHTFUL PLANNING, BEFORE A SINGLE BRICK IS LAID
              </figcaption>
            </figure>
          </div>
        </div>
      </Container>
    </Section>
  );
}
