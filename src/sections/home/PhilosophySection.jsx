import MascotPanel from '../../components/ui/MascotPanel';

const pillars = [
  {
    index: '01',
    eyebrow: 'MINDFUL OF',
    title: 'THE PEOPLE',
    description:
      'Thoughtful layouts, natural light, ventilation, comfort, safety and well-being come together to make everyday living healthier and more meaningful.',
  },
  {
    index: '02',
    eyebrow: 'MINDFUL OF',
    title: 'THE PLANET',
    description:
      'Water conservation, energy efficiency, sustainable materials, waste reduction and environmentally conscious planning — to reduce our impact while creating better environments.',
  },
  {
    index: '03',
    eyebrow: 'MINDFUL OF',
    title: 'THE FUTURE',
    description:
      'Enduring quality, intelligent technologies, adaptable planning and efficient construction — every development envisioned to remain relevant and valuable for generations.',
  },
];

export default function PhilosophySection() {
  return (
    <section id="philosophy" className="flex w-full flex-col bg-brand-blue lg:flex-row">
      {/* Left: turtle, always at the image's own 9:16 shape and never taller than the
          screen below the header, so the whole picture is visible. */}
      <MascotPanel className="mx-auto w-[min(100%,calc((100svh-74px)*9/16))] shrink-0 md:w-[calc((100svh-74px)*0.5)] lg:sticky lg:top-[74px] lg:mx-0 lg:w-[min(42.7vw,calc((100svh-74px)*9/16))] lg:self-start xl:top-[83px] xl:w-[min(42.7vw,calc((100svh-83px)*9/16))]" />

      {/* Right: Blue Philosophy Panel */}
      <div className="relative min-w-0 flex-1 overflow-hidden px-6 py-14 text-white sm:px-12 sm:py-16 lg:flex lg:flex-col lg:justify-center lg:px-14 lg:py-8 xl:px-[90px]">
        {/* Subtle "R" outline watermark */}
        <svg
          viewBox="0 0 360 440"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute top-10 right-0 h-[400px] w-auto xl:h-[640px] text-white/12"
        >
          <path
            d="M40 420V20h155c78 0 130 45 130 112 0 56-34 95-92 108l108 180h-86L156 250H116v170H40zm76-226h78c36 0 58-20 58-52s-22-50-58-50h-78v102z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>

        <div className="relative z-10 max-w-2xl xl:max-w-[645px] 2xl:mx-auto">
          <div data-anim="left" className="mb-4 flex items-center gap-3">
            <span data-anim="line" className="inline-block origin-left h-[1px] w-7 bg-white/60" aria-hidden="true" />
            <span className="text-[11px] font-medium tracking-[0.22em] text-white/90 uppercase">
              04 — OUR PHILOSOPHY
            </span>
          </div>

          <h2 data-anim="heading" className="font-display text-3xl font-bold tracking-[0.04em] uppercase leading-[1.08] text-white sm:text-5xl lg:text-[clamp(30px,5.2vh,52px)] lg:leading-[1.05]">
            EVERY DECISION,
            <br />
            <span className="text-light-blue">
              MADE WITH
              <br />
              PURPOSE.
            </span>
          </h2>

          <p data-anim="up" className="mt-5 max-w-xl text-sm font-light leading-relaxed text-white/85 lg:mt-[1.8vh] xl:max-w-[560px]">
            We believe the true measure of a development is not just how well it is built, but how
            thoughtfully it responds to life today and the world of tomorrow. Building Mindfully is
            our commitment to making every decision with purpose.
          </p>

          <div className="mt-10 lg:mt-[2.4vh] divide-y divide-white/20 border-t border-b border-white/20">
            {pillars.map((item) => (
              <div key={item.index} data-anim="up">
                <div className="grid grid-cols-1 gap-4 py-5 sm:grid-cols-12 sm:items-start sm:py-6 lg:py-[1.6vh] xl:grid-cols-[70fr_230fr_345fr] xl:gap-0">
                  <span className="text-xs font-medium text-white/60 sm:col-span-1 xl:col-span-1">
                    {item.index}
                  </span>
                  <div className="sm:col-span-5 xl:col-span-1">
                    <p className="text-[10px] font-medium tracking-[0.22em] text-light-blue uppercase">
                      {item.eyebrow}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold tracking-[0.04em] text-white uppercase lg:text-lg xl:text-[22px]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-xs font-light leading-relaxed text-white/85 sm:col-span-6 sm:text-[13px] xl:col-span-1 lg:text-[12px] lg:leading-[19px]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div data-anim="up" className="mt-8 lg:mt-[2.4vh] grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-start">
            <span className="text-[10px] font-medium tracking-[0.22em] text-light-blue uppercase sm:col-span-4 sm:pt-1">
              BRAND PURPOSE
            </span>
            <p className="text-base font-light leading-relaxed text-white sm:col-span-8 sm:text-lg lg:text-[15px]">
              To create healthier, resource-efficient and future-ready spaces that improve everyday
              life while reducing environmental impact.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
