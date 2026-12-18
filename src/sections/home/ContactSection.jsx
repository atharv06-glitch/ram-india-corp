import { ArrowRight } from 'lucide-react';
import EnquiryForm from '../../components/ui/EnquiryForm';
import { site } from '../../data/site';

export default function ContactSection() {
  return (
    <section id="contact" className="grid grid-cols-1 lg:grid-cols-12 xl:grid-cols-[645fr_795fr]">
      {/* Dark Left Panel */}
      <div className="relative flex flex-col justify-between overflow-hidden bg-navy px-6 py-16 text-white sm:px-12 sm:py-20 lg:col-span-5 lg:px-14 xl:col-span-1 xl:pl-[max(90px,calc(50vw-630px))]">
        <img
          src="/images/living-views.webp"
          width={1280}
          height={720}
          loading="lazy"
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[30%_center] opacity-60"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-navy/80 via-navy/70 to-navy/90"
          aria-hidden="true"
        />

        <div className="relative z-10">
          <div data-anim="left" className="mb-4 flex items-center gap-3">
            <span data-anim="line" className="inline-block origin-left h-[1px] w-7 bg-light-blue/70" aria-hidden="true" />
            <span className="text-[11px] font-medium tracking-[0.22em] text-white/85 uppercase">
              09 — GET IN TOUCH
            </span>
          </div>

          <h2 data-anim="heading" className="font-display text-3xl font-bold tracking-[0.04em] uppercase leading-[1.1] text-white sm:text-[42px] xl:text-[45px] xl:leading-[45px]">
            LET&apos;S FIND YOUR
            <br />
            <span className="text-light-blue">NEXT ADDRESS.</span>
          </h2>
        </div>

        <div className="relative z-10 mt-14 grid grid-cols-1 gap-8 border-t border-white/15 pt-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          <div data-anim="up">
            <p className="text-[10px] font-medium tracking-[0.2em] text-light-blue uppercase">
              CALL
            </p>
            <a
              href={site.phoneHref}
              className="mt-1.5 inline-block text-sm font-light text-white hover:text-light-blue"
            >
              {site.phone}
            </a>
          </div>

          <div data-anim="up">
            <p className="text-[10px] font-medium tracking-[0.2em] text-light-blue uppercase">
              EMAIL
            </p>
            <a
              href={site.emailHref}
              className="mt-1.5 inline-block text-sm font-light text-white hover:text-light-blue"
            >
              {site.email}
            </a>
          </div>

          <div data-anim="up">
            <p className="text-[10px] font-medium tracking-[0.2em] text-light-blue uppercase">
              WHATSAPP
            </p>
            <a
              href={site.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-light text-white hover:text-light-blue"
            >
              <span>Chat with our team</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div data-anim="up">
            <p className="text-[10px] font-medium tracking-[0.2em] text-light-blue uppercase">
              VISIT
            </p>
            <p className="mt-1.5 whitespace-pre-line text-sm font-light leading-relaxed text-white/90">
              {site.addressShort}
            </p>
          </div>
        </div>
      </div>

      {/* White Right Panel: Enquiry Form */}
      <div className="bg-white px-6 py-16 sm:px-12 sm:py-20 lg:col-span-7 lg:px-16 xl:col-span-1 xl:px-[82px] xl:pt-24 xl:pb-[127px]">
        <div data-anim="up" className="mx-auto max-w-2xl">
          <p className="text-[11px] font-medium tracking-[0.22em] text-brand-blue uppercase">
            ENQUIRE NOW
          </p>
          <h3 className="mt-2 font-display text-2xl font-bold tracking-[0.04em] uppercase leading-tight text-ink sm:text-3xl xl:leading-8">
            TELL US WHAT YOU&apos;RE LOOKING FOR.
            <br />
            WE&apos;LL TAKE IT FROM THERE.
          </h3>
          <p className="mt-3 text-sm font-light text-muted">
            Our team will call you back to share brochures, floor plans and site-visit slots.
          </p>

          <div className="mt-9">
            <EnquiryForm source="Contact Section" />
          </div>
        </div>
      </div>
    </section>
  );
}
