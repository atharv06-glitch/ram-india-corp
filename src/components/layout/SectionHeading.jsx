export default function SectionHeading({
  eyebrow,
  title,
  accentTitle,
  afterAccent,
  theme = 'light',
  className = '',
  headingClassName = '',
  stacked = false,
}) {
  const lineColor = theme === 'dark' ? 'bg-light-blue/70' : 'bg-brand-blue/70';
  const eyebrowColor =
    theme === 'dark'
      ? 'text-light-blue'
      : 'text-brand-blue';
  const mainTextColor = theme === 'dark' ? 'text-white' : 'text-ink';
  const accentColor = theme === 'dark' ? 'text-light-blue' : 'text-brand-blue';

  return (
    <div className={className}>
      {eyebrow && (
        <div data-anim="left" className="mb-4 flex items-center gap-3">
          <span data-anim="line" className={`inline-block origin-left h-[1px] w-7 ${lineColor}`} aria-hidden="true" />
          <span
            className={`text-[11px] font-medium tracking-[0.12em] uppercase xl:text-[13px] ${eyebrowColor}`}
          >
            {eyebrow}
          </span>
        </div>
      )}
      {title && (
        <h2 data-anim="heading"
          className={`font-display text-3xl font-bold tracking-[0.02em] uppercase leading-[1.08] sm:text-4xl lg:text-[46px] xl:text-[60px] xl:leading-none ${mainTextColor} ${headingClassName}`}
        >
          {title}
          {accentTitle && (
            <>
              {stacked ? <br /> : ' '}
              <span className={accentColor}>{accentTitle}</span>
            </>
          )}
          {afterAccent && (
            <>
              {' '}
              <span>{afterAccent}</span>
            </>
          )}
        </h2>
      )}
    </div>
  );
}
