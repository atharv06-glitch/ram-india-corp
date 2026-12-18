import { useState, useEffect } from 'react';
import { Phone, ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import Container from './Container';
import { headerNav } from '../../data/nav';
import { site } from '../../data/site';

export function RicLogo({ className = '', stacked = false }) {
  return (
    <span className={`inline-flex items-center ${stacked ? 'flex-col gap-1' : 'gap-2'} ${className}`}>
      <svg
        viewBox="115 58 352 352"
        aria-hidden="true"
        className={stacked ? 'h-20 w-20 shrink-0' : 'h-11 w-11 shrink-0'}
      >
        <circle cx="289" cy="234" r="174" fill="#FFFFFF" />
        <path
          d="M189 420V142c0-16 10-26 28-26h88c66 0 105 40 105 99 0 52-32 86-80 95l60 92v18h-58l-80-130v130z"
          fill="#0A1A3B"
        />
        <path d="M252 168h44c32 0 50 20 50 50 0 33-24 54-62 54h-32z" fill="#FFFFFF" />
        <text x="443" y="112" fill="#FFFFFF" fontSize="44" textAnchor="middle">®</text>
      </svg>
      <span className="font-display text-sm font-bold tracking-[0.03em] text-white uppercase">
        {site.brandName}
      </span>
    </span>
  );
}

export default function Header({ onOpenEnquiry }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = (e, item) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.getElementById(item.scrollTo);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-navy-hero/95 backdrop-blur-md">
      <Container>
        <div className="flex h-[74px] xl:h-[83px] items-center justify-between gap-4">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label="Ram India Corp Home"
          >
            <RicLogo />
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-6 xl:flex">
            {headerNav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item)}
                className="inline-flex items-center gap-1 text-[13px] font-light tracking-[0.02em] text-white/85 transition-colors hover:text-white"
              >
                <span>{item.label}</span>
                {item.hasDropdown && (
                  <ChevronDown className="h-3 w-3 opacity-60" aria-hidden="true" />
                )}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-5 xl:flex">
            <a
              href={site.phoneHref}
              className="inline-flex items-center gap-2 text-[13px] font-light text-white/90 transition-colors hover:text-white"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20">
                <Phone className="h-3 w-3" aria-hidden="true" />
              </span>
              <span>{site.phone}</span>
            </a>
            <button
              type="button"
              onClick={() => onOpenEnquiry?.({ source: 'Header Enquire Now' })}
              className="inline-flex cursor-pointer items-center gap-2.5 bg-white px-5 py-2.5 text-[13px] font-medium text-navy transition-colors hover:bg-light-blue"
            >
              <span>Enquire Now</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="flex h-10 w-10 cursor-pointer items-center justify-center border border-white/20 text-white xl:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </Container>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-navy-hero xl:hidden">
          <Container className="py-5">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
              {headerNav.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item)}
                  className="flex items-center justify-between border-b border-white/10 py-2.5 text-sm font-light text-white/90"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-3.5 w-3.5 opacity-50" aria-hidden="true" />
                </a>
              ))}
              <div className="mt-3 flex flex-col gap-3">
                <a
                  href={site.phoneHref}
                  className="inline-flex items-center gap-2 text-sm text-light-blue"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>{site.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenEnquiry?.({ source: 'Mobile Menu Enquire Now' });
                  }}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-white px-5 py-3 text-sm font-medium text-navy"
                >
                  <span>Enquire Now</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </nav>
          </Container>
        </div>
      )}
    </header>
  );
}
