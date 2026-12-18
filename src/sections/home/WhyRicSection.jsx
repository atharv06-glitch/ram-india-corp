import { useState } from 'react';
import Container from '../../components/layout/Container';
import Section from '../../components/layout/Section';
import SectionHeading from '../../components/layout/SectionHeading';
import Accordion from '../../components/ui/Accordion';
import { promises, promiseTags } from '../../data/promises';

export default function WhyRicSection() {
  // First item (01 Conscious Planning) open by default
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <Section id="why-ric" bg="white" className="py-14 sm:py-20 xl:pt-[120px] xl:pb-[146px]">
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center xl:grid-cols-[480px_1fr] xl:gap-[105px]">
          {/* Left Column */}
          <div className="lg:col-span-5 xl:col-span-1">
            <SectionHeading
              eyebrow="06 — WHY RAM INDIA CORP"
              title="FIVE PROMISES BEHIND EVERY"
              accentTitle="ADDRESS."
              headingClassName="xl:!text-[54px] xl:!leading-[55px]"
            />

            <p data-anim="up" className="mt-5 text-sm font-light leading-relaxed text-muted">
              Our core values guide every decision — from site selection and architecture to the
              day we hand over your keys.
            </p>

            {/* Tag Row */}
            <div className="mt-7 grid grid-cols-3 border border-ink/15 bg-white text-center">
              {promiseTags.map((tag, idx) => (
                <div
                  data-anim="up"
                  key={tag}
                  className={`min-w-0 px-1 py-3 text-[10px] font-medium tracking-[0.06em] sm:px-2 sm:tracking-[0.16em] text-ink uppercase ${
                    idx > 0 ? 'border-l border-ink/15' : ''
                  }`}
                >
                  {tag}
                </div>
              ))}
            </div>

            <div data-anim="reveal" className="mt-6 overflow-hidden">
              <img
                src="/images/blueprint-planning.webp"
                srcSet="/images/blueprint-planning-sm.webp 640w, /images/blueprint-planning.webp 1000w"
                sizes="(max-width: 1024px) 100vw, 40vw"
                width={1000}
                height={1250}
                loading="lazy"
                alt="Architectural plans and safety helmets representing engineering precision"
                className="aspect-[16/10] w-full xl:aspect-[480/353] object-cover"
              />
            </div>
          </div>

          {/* Right Column: Accordion */}
          <div className="lg:col-span-7 xl:col-span-1">
            <Accordion
              items={promises}
              openIndex={openIndex}
              onToggle={setOpenIndex}
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
