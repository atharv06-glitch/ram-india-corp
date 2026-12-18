import { useRef, useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export default function Carousel({
  totalItems,
  visibleCountLabel = 5,
  children,
  ariaLabel = 'Project carousel',
}) {
  const trackRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(visibleCountLabel);
  const [isDragging, setIsDragging] = useState(false);
  const dragState = useRef({ startX: 0, scrollLeft: 0 });

  const updateProgress = () => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setCurrentIndex(totalItems);
      return;
    }
    const ratio = el.scrollLeft / maxScroll;
    const count = Math.min(
      totalItems,
      Math.max(visibleCountLabel, Math.round(visibleCountLabel + ratio * (totalItems - visibleCountLabel)))
    );
    setCurrentIndex(count);
  };

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateProgress, { passive: true });
    return () => el.removeEventListener('scroll', updateProgress);
  }, [totalItems, visibleCountLabel]);

  const scrollByCard = (direction) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.45));
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const onMouseDown = (e) => {
    const el = trackRef.current;
    if (!el) return;
    setIsDragging(true);
    dragState.current = {
      startX: e.pageX - el.offsetLeft,
      scrollLeft: el.scrollLeft,
    };
  };

  const onMouseMove = (e) => {
    if (!isDragging) return;
    const el = trackRef.current;
    if (!el) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.4;
    el.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const stopDrag = () => setIsDragging(false);

  const progressPct = Math.min(100, Math.max(10, (currentIndex / totalItems) * 100));

  return (
    <div>
      <div
        ref={trackRef}
        role="region"
        aria-label={ariaLabel}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') scrollByCard(1);
          if (e.key === 'ArrowLeft') scrollByCard(-1);
        }}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
        className={`flex gap-6 overflow-x-auto pb-4 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {children}
      </div>

      {/* Bottom Controls: 05 / 10 + Progress Line + Prev/Next */}
      <div className="mt-8 flex items-center gap-6">
        <span className="shrink-0 text-xs font-medium tracking-[0.2em] text-ink">
          {String(currentIndex).padStart(2, '0')} / {String(totalItems).padStart(2, '0')}
        </span>

        <div className="relative h-[1px] flex-1 bg-ink/15">
          <div
            className="absolute top-0 left-0 h-[2px] -translate-y-[0.5px] bg-ink transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous completed projects"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-ink/15 bg-white text-ink transition-colors hover:border-ink hover:bg-ice"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next completed projects"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-navy text-white transition-colors hover:bg-brand-blue"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
