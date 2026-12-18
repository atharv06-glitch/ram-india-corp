import Container from '../../components/layout/Container';
import Section from '../../components/layout/Section';
import SectionHeading from '../../components/layout/SectionHeading';

const sketchItems = [
  { label: 'Natural light & ventilation', tag: 'PEOPLE' },
  { label: 'Water & energy efficiency', tag: 'PLANET' },
  { label: 'Adaptable, enduring design', tag: 'FUTURE' },
];

export default function LivingSection({ onOpenEnquiry }) {
  return (
    <Section id="living" bg="cream" className="py-20 sm:py-28 xl:pt-[120px] xl:pb-[140px]">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="05 — LIVING AT RAM INDIA"
            title="DESIGNED AROUND THE WAY PEOPLE"
            accentTitle="LIVE, FEEL AND GROW."
            className="max-w-3xl xl:max-w-[1010px]"
          />

          <button data-anim="up"
            type="button"
            onClick={() =>
              onOpenEnquiry?.({
                source: 'Living Explore Amenities',
              })
            }
            className="shrink-0 cursor-pointer self-start border border-ink/20 bg-white px-5 py-3 text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-ice lg:self-auto"
          >
            Explore Amenities
          </button>
        </div>

        {/* Row 1: Large left image + right intro & pool image (flush bottom alignment) */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch xl:grid-cols-[727fr_513fr] xl:gap-5">
          <div data-anim="reveal" className="group relative overflow-hidden lg:col-span-7 xl:col-span-1">
            <img
              src="/images/living-interiors.webp"
              srcSet="/images/living-interiors-sm.webp 640w, /images/living-interiors.webp 1280w"
              sizes="(max-width: 1024px) 100vw, 58vw"
              width={1280}
              height={720}
              loading="lazy"
              alt="Crafted interior staircase with warm architectural wall lighting"
              className="aspect-[16/10] h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] lg:aspect-auto lg:min-h-[420px] xl:min-h-[465px]"
            />
            <span className="absolute bottom-0 left-0 bg-white px-4 py-2.5 text-[10px] font-medium tracking-[0.2em] text-ink uppercase">
              01 &nbsp; CRAFTED INTERIORS
            </span>
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-5 xl:col-span-1">
            <p data-anim="up" className="text-sm font-light leading-relaxed text-muted sm:text-[15px]">
              Every home begins with the people who will live in it. Daylight, natural ventilation,
              acoustic privacy and a seamless connection to nature are planned in from the first
              sketch — so wellbeing becomes part of the everyday.
            </p>

            <div data-anim="reveal" className="group relative flex-1 overflow-hidden">
              <img
                src="/images/living-unwind.webp"
                srcSet="/images/living-unwind-sm.webp 640w, /images/living-unwind.webp 1280w"
                sizes="(max-width: 1024px) 100vw, 40vw"
                width={1280}
                height={720}
                loading="lazy"
                alt="Poolside leisure deck surrounded by lush palms for residents to unwind"
                className="aspect-[16/10] h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] lg:aspect-auto lg:min-h-[260px] xl:min-h-[270px]"
              />
              <span className="absolute bottom-0 left-0 bg-white px-4 py-2.5 text-[10px] font-medium tracking-[0.2em] text-ink uppercase">
                02 &nbsp; SPACES TO UNWIND
              </span>
            </div>
          </div>
        </div>

        {/* Row 2: Planned in from first sketch list + Views that breathe */}
        <div className="mt-6 grid grid-cols-1 items-end gap-8 lg:grid-cols-12 xl:mt-5 xl:grid-cols-[405fr_834fr] xl:gap-5">
          <div className="lg:col-span-4 lg:pb-2 xl:col-span-1">
            <h3 data-anim="up" className="font-display text-2xl font-bold tracking-[0.04em] uppercase leading-tight text-ink xl:text-[30px] xl:leading-[33px] xl:tracking-[0.01em]">
              PLANNED IN FROM
              <br />
              <span className="text-brand-blue">THE VERY FIRST SKETCH.</span>
            </h3>

            <ul className="mt-6 divide-y divide-ink/10 border-t border-b border-ink/10">
              {sketchItems.map((item) => (
                <li data-anim="left"
                  key={item.label}
                  className="flex items-center justify-between py-3.5 text-xs xl:text-[14px]"
                >
                  <span className="font-light text-ink">{item.label}</span>
                  <span className="text-[10px] font-medium tracking-[0.2em] text-muted uppercase">
                    {item.tag}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-4 text-[11px] font-light text-muted/75">
              Images are representational and for lifestyle illustration only.
            </p>
          </div>

          <div data-anim="reveal" className="group relative overflow-hidden lg:col-span-8 xl:col-span-1">
            <img
              src="/images/living-views.webp"
              srcSet="/images/living-views-sm.webp 640w, /images/living-views.webp 1280w"
              sizes="(max-width: 1024px) 100vw, 66vw"
              width={1280}
              height={720}
              loading="lazy"
              alt="Resident relaxing on a terrace overlooking a golden sunset skyline"
              className="aspect-[16/9] w-full xl:aspect-[834/391] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute bottom-0 left-0 bg-white px-4 py-2.5 text-[10px] font-medium tracking-[0.2em] text-ink uppercase">
              03 &nbsp; VIEWS THAT BREATHE
            </span>
          </div>
        </div>
      </Container>
    </Section>
  );
}
