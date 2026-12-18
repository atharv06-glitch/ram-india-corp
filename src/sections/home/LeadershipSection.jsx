import Container from '../../components/layout/Container';
import Section from '../../components/layout/Section';
import SectionHeading from '../../components/layout/SectionHeading';
import { leadership } from '../../data/team';

export default function LeadershipSection() {
  const { founder, directors, quote } = leadership;

  return (
    <Section id="leadership" bg="cream" className="py-20 sm:py-28 xl:pt-[128px] xl:pb-[136px]">
      <Container>
        <SectionHeading
          eyebrow="08 — LEADERSHIP"
          title="THE VISION"
          accentTitle="BEHIND THE GROWTH."
          stacked
          className="max-w-3xl"
        />

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start xl:grid-cols-[571px_1fr] xl:gap-[74px]">
          {/* Founder Large Portrait */}
          <div className="relative lg:col-span-5 xl:col-span-1">
            <img
              data-anim="reveal"
              src={founder.image}
              srcSet={founder.srcSet}
              sizes="(max-width: 1024px) 100vw, 40vw"
              width={founder.width}
              height={founder.height}
              loading="lazy"
              alt={founder.alt}
              className="aspect-[4/5] w-full object-cover object-top xl:aspect-[571/676]"
            />
            <div data-anim="up" className="bg-white p-6 shadow-sm sm:relative sm:-mt-16 sm:ml-auto sm:w-[76%] xl:-mr-[45px] xl:-mt-[94px] xl:w-[285px] xl:shadow-xl">
              <h3 className="text-xl font-normal text-ink">{founder.name}</h3>
              <p className="mt-1 text-[10px] font-medium tracking-[0.18em] text-brand-blue uppercase">
                {founder.role}
              </p>
            </div>
          </div>

          {/* Right: Quote + Founder Bio + Two Managing Directors */}
          <div className="lg:col-span-7 xl:col-span-1">
            <blockquote data-anim="up" className="text-2xl font-light leading-snug text-ink sm:text-[28px] xl:text-[34px] xl:leading-[41px]">
              Lasting businesses are created not merely through scale, but through{' '}
              <span className="font-normal text-brand-blue">
                trust, clarity and consistent purpose.
              </span>
            </blockquote>

            <p data-anim="up" className="mt-5 text-sm font-light leading-relaxed text-muted">
              {founder.bio}
            </p>

            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2">
              {directors.map((director) => (
                <div key={director.name} data-anim="up">
                  <article className="group">
                    <div data-anim="reveal" className="overflow-hidden">
                      <img
                        src={director.image}
                        srcSet={director.srcSet}
                        sizes="(max-width: 640px) 100vw, 24vw"
                        width={director.width}
                        height={director.height}
                        loading="lazy"
                        alt={director.alt}
                        className="aspect-[4/5] w-full object-cover object-top xl:aspect-[295/323] transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <h3 className="mt-4 text-lg font-normal text-ink xl:text-2xl">{director.name}</h3>
                    <p className="mt-1 text-[10px] font-medium tracking-[0.18em] text-brand-blue uppercase">
                      {director.role}
                    </p>
                    <p className="mt-3 text-xs font-light leading-relaxed text-muted">
                      {director.bio}
                    </p>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
