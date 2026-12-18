export default function Tabs({ tabs, activeTab, onChange, className = '' }) {
  const handleKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      onChange(tabs[(idx + 1) % tabs.length]);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      onChange(tabs[(idx - 1 + tabs.length) % tabs.length]);
    }
  };

  return (
    <div
      role="tablist"
      aria-label="Project categories"
      className={`inline-flex flex-wrap border border-ink/15 bg-white ${className}`}
    >
      {tabs.map((tab, idx) => {
        const isActive = tab === activeTab;
        return (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(tab)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            className={`cursor-pointer px-4 py-2.5 text-xs font-medium tracking-[0.02em] transition-colors sm:px-5 ${
              isActive
                ? 'bg-navy text-white'
                : 'bg-white text-muted hover:bg-ice hover:text-ink'
            }`}
          >
            {tab}
          </button>
        );
      })}
    </div>
  );
}
