import { ArrowRight, Mouse } from 'lucide-react';
import Container from '../../components/layout/Container';
import Button from '../../components/layout/Button';
import { site } from '../../data/site';
import { featuredProject } from '../../data/projects';

export default function HeroSection({ onOpenEnquiry }) {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="relative w-full overflow-hidden bg-navy-hero text-white">
      {/* Full-width Hero R + hand-and-branch visual */}
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/images/hero-r-hand.webp"
          srcSet="/images/hero-r-hand-sm.webp 768w, /images/hero-r-hand.webp 1440w"
          sizes="100vw"
          width={1440}
          height={810}
          fetchPriority="high"
          alt="Ram India Corp giant R monogram framing a human hand clasping a leafy branch"
          className="h-full w-full object-cover object-[78%_center] lg:object-right"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-navy-hero via-navy-hero/80 to-navy-hero/20 lg:via-navy-hero/45 lg:to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-navy-hero/90 via-transparent to-navy-hero/40 lg:hidden"
          aria-hidden="true"
        />
      </div>

      <Container className="relative z-10 pt-14 pb-8 sm:pt-20 lg:pt-28 lg:pb-12 xl:pt-[130px] xl:pb-[12px]">
        <div className="hero-enter max-w-xl xl:max-w-3xl">
          <div className="mb-5 flex items-center gap-3 sm:mb-6">
            <span className="inline-block h-[1px] w-7 bg-light-blue/60" aria-hidden="true" />
            <span className="text-[10px] font-medium tracking-[0.12em] text-light-blue uppercase sm:text-[11px] xl:text-[13px]">
              {site.eyebrowMeta}
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-[0.04em] uppercase leading-[1.02] text-white sm:text-6xl lg:text-[76px] xl:text-[112px] xl:leading-[107px] xl:tracking-[0.01em]">
            BUILDING
            <br />
            <span className="text-light-blue">MINDFULLY.</span>
          </h1>

          <p className="mt-5 max-w-md text-sm font-light leading-relaxed text-white/85 sm:mt-6 sm:text-base xl:mt-8 xl:text-[15px] xl:leading-[26px]">
            For over three decades, Ram India Corp has shaped homes around people, functionality
            and long-term value — guided by a responsibility to the planet and the future.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-9 sm:gap-4 xl:mt-10">
            <Button
              variant="white"
              icon
              onClick={() => scrollToSection('projects')}
            >
              Explore Projects
            </Button>
            <Button
              variant="outlineLight"
              onClick={() =>
                onOpenEnquiry?.({
                  source: 'Hero Book a Site Visit',
                  scheduleVisit: true,
                })
              }
            >
              Book a Site Visit
            </Button>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="hero-enter-delay mt-14 flex flex-col justify-between gap-5 border-t border-white/10 pt-6 pr-12 sm:mt-20 xl:mt-[64px] sm:flex-row sm:items-center xl:pr-0">
          <button
            type="button"
            onClick={() => scrollToSection('who-we-are')}
            className="inline-flex cursor-pointer items-center gap-3 self-start text-xs font-light tracking-[0.04em] text-white/70 transition-colors hover:text-white sm:self-auto"
          >
            <span className="scroll-cue-float flex h-8 w-5 items-center justify-center rounded-full border border-white/25">
              <Mouse className="h-3 w-3" aria-hidden="true" />
            </span>
            <span>Scroll to explore</span>
          </button>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <span className="border border-white/20 px-3 py-1.5 text-[10px] font-medium tracking-[0.18em] text-white/80 uppercase">
              NEWLY LAUNCHED
            </span>

            <div className="flex items-center gap-3.5">
              <img
                src="/images/palm-drive-sm.webp"
                width={640}
                height={800}
                alt={featuredProject.shortTitle}
                className="h-12 w-12 object-cover"
              />
              <div>
                <p className="text-sm font-medium text-white">{featuredProject.shortTitle}</p>
                <p className="text-xs font-light text-white/65">
                  {featuredProject.location} · {featuredProject.config}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                onOpenEnquiry?.({
                  project: 'Palm Drive — Kharadi',
                  source: 'Hero Request Brochure',
                })
              }
              className="inline-flex cursor-pointer items-center gap-2 border-b border-white/30 pb-1 text-xs font-medium text-white transition-colors hover:border-light-blue hover:text-light-blue"
            >
              <span>Request Brochure</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
