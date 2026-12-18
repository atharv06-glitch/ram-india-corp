import Container from '../../components/layout/Container';
import Section from '../../components/layout/Section';
import Counter from '../../components/ui/Counter';
import { stats } from '../../data/stats';

export default function StatsSection() {
  return (
    <Section bg="cream" className="pb-20 sm:pb-24 xl:pb-12">
      <Container>
        <div className="grid grid-cols-2 border-t border-ink/10 pt-12 lg:grid-cols-4">
          {stats.map((item, idx) => (
            <div data-anim="up"
              key={item.id}
              className={`flex flex-col items-center px-4 py-6 text-center ${
                idx > 0 ? 'lg:border-l lg:border-ink/10' : ''
              } ${idx % 2 === 1 ? 'border-l border-ink/10 lg:border-l' : ''}`}
            >
              <div className="flex items-baseline font-sans text-4xl font-bold tracking-tight text-ink sm:text-5xl lg:text-[56px] xl:text-[86px] xl:leading-none">
                <Counter target={item.value} />
                {item.unit && (
                  <span className="ml-1 text-xl font-bold text-ink sm:text-2xl">
                    {item.unit}
                  </span>
                )}
                <sup className="ml-0.5 text-xl font-bold text-brand-blue sm:text-2xl">
                  {item.suffix}
                </sup>
              </div>
              <p className="mt-3 text-[10px] font-medium tracking-[0.2em] text-muted uppercase sm:text-[11px]">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
