import { ArrowRight } from 'lucide-react';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon = false,
  className = '',
  type = 'button',
  ...props
}) {
  const variants = {
    primary: 'bg-brand-blue text-white hover:bg-[#165896] border border-transparent',
    white: 'bg-white text-navy hover:bg-light-blue border border-transparent',
    outlineLight:
      'bg-transparent text-white border border-white/30 hover:border-white hover:bg-white/10',
    outlineDark:
      'bg-transparent text-ink border border-ink/20 hover:border-ink hover:bg-ink/5',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3.5 text-[13px]',
    lg: 'px-7 py-4 text-sm',
  };

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2.5 font-medium tracking-[0.02em] transition-colors duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant] || variants.primary} ${sizes[size] || sizes.md} ${className}`}
      {...props}
    >
      <span>{children}</span>
      {icon && <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
    </button>
  );
}
