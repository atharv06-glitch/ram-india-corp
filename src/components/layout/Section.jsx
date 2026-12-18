export default function Section({ id, children, className = '', bg = 'cream' }) {
  const bgMap = {
    cream: 'bg-cream text-ink',
    ice: 'bg-ice text-ink',
    navy: 'bg-navy text-white',
    blue: 'bg-brand-blue text-white',
    white: 'bg-white text-ink',
  };

  return (
    <section id={id} className={`${bgMap[bg] || bgMap.cream} ${className}`}>
      {children}
    </section>
  );
}
