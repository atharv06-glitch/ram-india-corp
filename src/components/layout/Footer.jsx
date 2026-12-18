import { useState } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import Container from './Container';
import { RicLogo } from './Header';
import { footerColumns, legalLinks } from '../../data/nav';
import { site } from '../../data/site';
import { submitNewsletter } from '../../lib/submitEnquiry';

function SocialIcon({ id }) {
  if (id === 'facebook') {
    return (
      <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    );
  }
  if (id === 'instagram') {
    return (
      <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.2c3.2 0 3.6 0 4.8.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.81s0 3.55-.07 4.81c-.15 3.23-1.67 4.77-4.92 4.92-1.26.06-1.64.07-4.8.07s-3.55 0-4.81-.07c-3.25-.15-4.77-1.69-4.92-4.92C2.2 15.55 2.2 15.17 2.2 12s0-3.55.07-4.81c.15-3.23 1.67-4.77 4.92-4.92C8.45 2.2 8.83 2.2 12 2.2zm0 1.8c-3.15 0-3.52 0-4.76.07-2.32.1-3.4 1.2-3.5 3.5-.07 1.24-.07 1.6-.07 4.43s0 3.2.07 4.44c.1 2.31 1.18 3.4 3.5 3.5 1.24.06 1.6.07 4.76.07 3.15 0 3.52 0 4.76-.07 2.31-.1 3.4-1.19 3.5-3.5.06-1.24.07-1.6.07-4.44s0-3.2-.07-4.43c-.1-2.31-1.19-3.4-3.5-3.5-1.24-.07-1.6-.07-4.76-.07zm0 3.4a4.6 4.6 0 110 9.2 4.6 4.6 0 010-9.2zm0 7.4a2.8 2.8 0 100-5.6 2.8 2.8 0 000 5.6zm5.9-7.6a1.1 1.1 0 11-2.2 0 1.1 1.1 0 012.2 0z" />
      </svg>
    );
  }
  if (id === 'linkedin') {
    return (
      <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6.94 5a2 2 0 11-4-.002 2 2 0 014 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
      </svg>
    );
  }
  return <Phone className="h-3.5 w-3.5" aria-hidden="true" />;
}

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [error, setError] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    setStatus('submitting');
    try {
      await submitNewsletter(email.trim());
      setStatus('success');
      setEmail('');
    } catch (err) {
      setError(err?.message || 'Unable to subscribe right now.');
      setStatus('error');
    }
  };

  const handleLinkClick = (e, link) => {
    if (link.isExternal) return;
    e.preventDefault();
    const target = document.getElementById(link.scrollTo);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-navy text-white">
      <Container className="pt-16 pb-10 sm:pt-20 xl:pt-[90px]">
        {/* Top Row: BUILDING MINDFULLY + Newsletter */}
        <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-14 text-center lg:flex-row lg:items-end lg:text-left">
          <div data-anim="up">
            <p className="font-display text-4xl font-bold tracking-[0.04em] uppercase leading-[1.02] text-white sm:text-6xl lg:text-[68px] xl:text-[112px] xl:leading-[107px] xl:tracking-[0.01em]">
              BUILDING
              <br />
              <span className="text-light-blue">MINDFULLY.</span>
            </p>
          </div>

          <div data-anim="up" className="mx-auto w-full max-w-md lg:mx-0 xl:max-w-[345px]">
            <p className="mb-4 text-sm font-light leading-relaxed text-white/75">
              Be the first to hear about new launches, site events and updates from Ram India Corp.
            </p>
            <form onSubmit={handleSubscribe} className="relative">
              <div className="flex items-center border-b border-white/25 pb-2.5 focus-within:border-light-blue">
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Your email address
                </label>
                <input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setStatus('idle');
                  }}
                  placeholder="Your email address"
                  required
                  className="w-full bg-transparent text-sm font-light text-white placeholder:text-white/45 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 pl-4 text-xs font-medium tracking-[0.04em] text-white transition-colors hover:text-light-blue"
                >
                  <span>{status === 'submitting' ? 'Sending...' : 'Subscribe'}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
              {status === 'success' && (
                <p className="mt-2 text-xs text-light-blue" role="status">
                  Thank you — we will keep you updated on upcoming launches.
                </p>
              )}
              {status === 'error' && (
                <p className="mt-2 text-xs text-red-300" role="alert">
                  {error}
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Middle Columns */}
        <div className="grid grid-cols-1 gap-10 border-b border-white/10 py-12 text-center sm:grid-cols-2 lg:text-left lg:grid-cols-12 xl:grid-cols-[345fr_221fr_222fr_222fr_250fr] xl:gap-0">
          <div data-anim="up" className="sm:col-span-2 lg:col-span-4 xl:col-span-1">
            <div className="mb-5 flex justify-center lg:justify-start">
              <RicLogo stacked />
            </div>
            <p className="mx-auto max-w-xs text-xs lg:mx-0 font-light leading-relaxed text-white/60">
              Building residential and mixed-use developments across Pune — guided by people,
              planet and the future.
            </p>
          </div>

          {footerColumns.map((col) => (
            <div data-anim="up" key={col.heading} className="lg:col-span-2 xl:col-span-1">
              <h3 className="mb-4 font-display text-xs font-bold tracking-[0.08em] text-light-blue uppercase xl:text-[15px]">
                {col.heading}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link)}
                      className="text-xs font-light text-white/70 transition-colors hover:text-white"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div data-anim="up" className="lg:col-span-2 xl:col-span-1">
            <h3 className="mb-4 font-display text-xs font-bold tracking-[0.08em] text-light-blue uppercase xl:text-[15px]">
              CONTACT
            </h3>
            <div className="space-y-3 text-xs font-light text-white/75">
              <p className="leading-relaxed">{site.address}</p>
              <p>
                <a href={site.phoneHref} className="hover:text-white">
                  {site.phone}
                </a>
                <br />
                <a href={site.emailHref} className="hover:text-white">
                  {site.email}
                </a>
              </p>
            </div>
            <div className="mt-5 flex items-center justify-center gap-2.5 lg:justify-start">
              {site.socials.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={soc.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/75 transition-colors hover:border-light-blue hover:text-white"
                >
                  <SocialIcon id={soc.id} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div id="footer-disclaimer" className="border-b border-white/10 py-6 text-center lg:text-left">
          <p className="text-[11px] font-light leading-relaxed text-white/45">{site.disclaimer}</p>
        </div>

        {/* Bottom Copyright & Legal */}
        <div className="flex flex-col items-center justify-between gap-4 pt-6 text-center text-[11px] font-light text-white/50 lg:flex-row lg:text-left">
          <p>{site.copyright}</p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {legalLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link)}
                className="transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
