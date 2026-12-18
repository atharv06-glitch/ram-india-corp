import Container from '../../components/layout/Container';

export default function QuoteBannerSection() {
  return (
    <section className="relative overflow-hidden bg-[#2D4A1E] text-white">
      {/* Full width, as in the design: the arm and branch reach both edges. On desktop the
          frame trims only plain background above and below the handshake. */}
      <img
        src="/images/quote-hand-branch.webp"
        srcSet="/images/quote-hand-branch-sm.webp 768w, /images/quote-hand-branch.webp 1122w"
        sizes="100vw"
        width={1122}
        height={1402}
        loading="lazy"
        alt="Human hand holding a natural branch with green leaves against a soft sunlit forest backdrop"
        className="block h-[420px] w-full object-cover object-[center_70%] sm:h-[480px] lg:aspect-[1122/620] lg:h-auto lg:object-[center_72%]"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/15 to-transparent"
        aria-hidden="true"
      />
      <Container className="pointer-events-none absolute inset-0 flex items-start pt-10 sm:pt-14 lg:pt-[9vw]">
        <blockquote data-anim="up" className="max-w-md text-2xl font-light leading-snug text-white sm:text-3xl lg:text-[33px] xl:leading-[39px]">
          “Spaces that care for people, respect resources and remain relevant{' '}
          <strong className="font-semibold">for generations.</strong>
        </blockquote>
      </Container>
    </section>
  );
}
