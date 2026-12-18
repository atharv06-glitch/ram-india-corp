import { Plus, Minus } from 'lucide-react';

export default function Accordion({ items, openIndex, onToggle }) {
  return (
    <div className="divide-y divide-ink/12 border-t border-b border-ink/12">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `accordion-panel-${item.index}`;
        const buttonId = `accordion-btn-${item.index}`;

        return (
          <div data-anim="up" key={item.index} className="py-4 sm:py-5 xl:py-8">
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => onToggle(isOpen ? -1 : idx)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
            >
              <div className="flex items-center gap-5 sm:gap-8">
                <span className="text-xs font-medium tracking-[0.12em] text-muted">
                  {item.index}
                </span>
                <span
                  className={`font-display text-base font-bold tracking-[0.06em] uppercase transition-colors duration-200 sm:text-xl xl:text-[28px] ${
                    isOpen ? 'text-brand-blue' : 'text-ink hover:text-brand-blue'
                  }`}
                >
                  {item.title}
                </span>
              </div>

              <span
                className={`flex h-9 w-9 shrink-0 xl:h-10 xl:w-10 items-center justify-center rounded-full border transition-all duration-300 ${
                  isOpen
                    ? 'rotate-180 border-brand-blue bg-brand-blue text-white'
                    : 'border-ink/15 bg-white text-ink'
                }`}
                aria-hidden="true"
              >
                {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              </span>
            </button>

            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? 'mt-5 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <div className="grid grid-cols-1 gap-6 pl-9 sm:pl-14 xl:pl-[75px] md:grid-cols-12 md:items-start">
                  <p className="text-sm font-light leading-relaxed text-muted md:col-span-7">
                    {item.description}
                  </p>
                  <ul className="space-y-2 md:col-span-5">
                    {item.points.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-center gap-2.5 border border-ink/10 bg-white px-3.5 py-2.5 text-xs font-medium text-ink"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-brand-blue" aria-hidden="true" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
