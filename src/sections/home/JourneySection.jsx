import { useState } from 'react';
import Container from '../../components/layout/Container';
import Section from '../../components/layout/Section';
import SectionHeading from '../../components/layout/SectionHeading';
import { timelineMilestones, journeyCards } from '../../data/timeline';

export default function JourneySection() {
  const [activeYear, setActiveYear] = useState('2010');
  const activeIdx = timelineMilestones.findIndex((m) => m.year === activeYear);
  const progressPct =
    activeIdx >= 0 ? ((activeIdx + 0.5) / timelineMilestones.length) * 100 : 50;

  // Highlight the latest card reached on the timeline, so years without a card of
  // their own keep the previous one and the highlight only moves forward.
  const activeCardIdx = Math.max(
    0,
    journeyCards.findLastIndex((c) => Number(c.year) <= Number(activeYear))
  );

  return (
    <Section id="journey" bg="navy" className="py-20 sm:py-28 xl:pt-[120px] xl:pb-[112px]">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            theme="dark"
            eyebrow="07 — OUR JOURNEY"
            title="THREE DECADES OF"
            accentTitle="EARNED TRUST."
            stacked
            className="max-w-xl xl:max-w-3xl"
          />
          <p data-anim="up" className="max-w-sm text-sm font-light leading-relaxed text-white/75">
            From an oil trading depot in 1990 to landmark residences across Pune — a journey built
            on foresight, determination and customer confidence.
          </p>
        </div>

        {/* Interactive Timeline 1990 - 2023 */}
        <div className="mt-14 overflow-x-auto pb-4">
          <div className="relative min-w-[780px]">
            {/* Horizontal track line */}
            <div
              className="absolute top-[42px] right-0 left-0 h-[1px] bg-white/15"
              aria-hidden="true"
            />
            <div
              className="absolute top-[42px] left-0 h-[2px] bg-light-blue transition-all duration-300"
              style={{ width: `${progressPct}%` }}
              aria-hidden="true"
            />

            <div className="grid grid-cols-9 gap-2">
              {timelineMilestones.map((m, idx) => {
                const isSelected = m.year === activeYear;
                const isPast = idx < activeIdx;
                return (
                  <button
                    data-anim="up"
                    key={m.year}
                    type="button"
                    onClick={() => setActiveYear(m.year)}
                    onMouseEnter={() => setActiveYear(m.year)}
                    aria-pressed={isSelected}
                    className="group relative flex cursor-pointer flex-col items-center text-center focus-visible:outline-light-blue"
                  >
                    <span
                      className={`font-display text-sm font-bold tracking-[0.06em] transition-colors sm:text-base xl:font-sans xl:text-[16px] xl:font-normal ${
                        isSelected
                          ? 'scale-110 text-white'
                          : isPast
                          ? 'text-white/75'
                          : 'text-white/45 group-hover:text-white/80'
                      }`}
                    >
                      {m.year}
                    </span>

                    <span className="relative my-4 flex h-6 w-6 items-center justify-center">
                      {isSelected && (
                        <span
                          className="absolute h-6 w-6 rounded-full bg-white/20"
                          aria-hidden="true"
                        />
                      )}
                      <span
                        className={`rounded-full transition-all ${
                          isSelected
                            ? 'h-3.5 w-3.5 bg-white ring-4 ring-white/25'
                            : isPast
                            ? 'h-2 w-2 bg-light-blue'
                            : 'h-2 w-2 border border-white/40 bg-navy group-hover:border-white'
                        }`}
                      />
                    </span>

                    <span
                      className={`text-[9px] font-medium tracking-[0.14em] uppercase leading-tight transition-colors ${
                        isSelected ? 'text-white' : 'text-white/45 group-hover:text-white/75'
                      }`}
                    >
                      {m.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Three Stat Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3 xl:grid-cols-[353fr_353fr_511fr] xl:gap-[21px]">
          {journeyCards.map((card, idx) => {
            const isHighlighted = idx === activeCardIdx;
            return (
              <div key={card.eyebrow} data-anim="up">
                <div
                  className={`flex h-full flex-col justify-between border p-8 xl:min-h-[340px] transition-all duration-300 hover:-translate-y-1 ${
                    isHighlighted
                      ? 'border-brand-blue bg-brand-blue text-white shadow-lg'
                      : 'border-white/15 bg-white/[0.02] text-white hover:border-white/35'
                  }`}
                >
                <div>
                  <p
                    className={`text-[10px] font-medium tracking-[0.2em] uppercase ${
                      isHighlighted ? 'text-white/85' : 'text-light-blue'
                    }`}
                  >
                    {card.eyebrow}
                  </p>

                  {card.statNumber ? (
                    <div className="mt-6 flex items-baseline gap-2">
                      <span className="text-5xl font-light tracking-tight sm:text-6xl xl:text-[96px] xl:leading-none">
                        {card.statNumber}
                      </span>
                      <span className="text-lg font-light text-white/85">{card.statUnit}</span>
                    </div>
                  ) : (
                    <div className="mt-6">
                      <p className="text-4xl font-light tracking-tight text-white xl:text-[72px] xl:leading-[75px]">
                        {card.statPrefix}
                      </p>
                      <p className="font-display text-3xl font-bold tracking-[0.04em] text-light-blue uppercase sm:text-4xl lg:text-3xl xl:text-[72px] xl:leading-[75px]">
                        {card.statHighlight}
                      </p>
                    </div>
                  )}

                  {card.headline && (
                    <h3 className="mt-3 font-display text-sm font-bold xl:text-[19px] tracking-[0.08em] uppercase">
                      {card.headline}
                    </h3>
                  )}
                </div>

                <p className="mt-8 text-xs font-light leading-relaxed text-white/80">
                  {card.description}
                </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
