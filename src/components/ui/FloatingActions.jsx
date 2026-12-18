import { site } from '../../data/site';

export default function FloatingActions({ onOpenEnquiry }) {
  return (
    <>
      {/* Side ENQUIRE tab */}
      <button
        type="button"
        onClick={() => onOpenEnquiry?.({ source: 'Side Enquire Tab' })}
        aria-label="Open Enquiry Form"
        className="fixed top-1/2 right-0 z-30 -translate-y-1/2 hidden cursor-pointer bg-brand-blue px-2 py-4 sm:block text-[9px] font-medium tracking-[0.25em] text-white uppercase shadow-lg transition-colors hover:bg-navy sm:px-2.5 sm:py-5 sm:text-[10px] [writing-mode:vertical-rl] rotate-180"
      >
        ENQUIRE
      </button>

      {/* Floating WhatsApp button */}
      <a
        href={site.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Ram India Corp on WhatsApp"
        className="fixed right-4 bottom-4 z-30 flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 sm:right-5 sm:bottom-5 sm:h-12 sm:w-12"
      >
        <svg className="h-5 w-5 fill-current sm:h-6 sm:w-6" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.79 14.01c-.24.68-1.42 1.31-1.97 1.39-.51.07-1.15.1-1.85-.12-.43-.14-.98-.32-1.69-.63-2.98-1.29-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.38.79-.38.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.32.39-.45.52-.15.15-.31.32-.13.62.18.3.79 1.31 1.71 2.12 1.18 1.05 2.17 1.38 2.48 1.53.3.15.48.12.66-.07.18-.2.76-.88.96-1.19.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.96.3.15.49.22.57.35.07.12.07.72-.17 1.4z" />
        </svg>
      </a>
    </>
  );
}
