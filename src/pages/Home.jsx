import { useState, useCallback } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import FloatingActions from '../components/ui/FloatingActions';
import Modal from '../components/ui/Modal';
import EnquiryForm from '../components/ui/EnquiryForm';
import HeroSection from '../sections/home/HeroSection';
import WhoWeAreSection from '../sections/home/WhoWeAreSection';
import StatsSection from '../sections/home/StatsSection';
import ProjectsSection from '../sections/home/ProjectsSection';
import CompletedProjectsSection from '../sections/home/CompletedProjectsSection';
import QuoteBannerSection from '../sections/home/QuoteBannerSection';
import PhilosophySection from '../sections/home/PhilosophySection';
import LivingSection from '../sections/home/LivingSection';
import WhyRicSection from '../sections/home/WhyRicSection';
import JourneySection from '../sections/home/JourneySection';
import LeadershipSection from '../sections/home/LeadershipSection';
import ContactSection from '../sections/home/ContactSection';
import { site } from '../data/site';
import { enquiryProjects } from '../data/projects';
import { useScrollAnimations } from '../lib/useScrollAnimations';

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'Ram India Corp',
      url: 'https://ramindiacorp.com/',
      logo: 'https://ramindiacorp.com/favicon.svg',
      telephone: site.phone,
      email: site.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'C.T.S. No. 860, 862/1 & 2, Bibwewadi',
        addressLocality: 'Pune',
        addressRegion: 'Maharashtra',
        postalCode: '411037',
        addressCountry: 'IN',
      },
    },
    {
      '@type': 'RealEstateAgent',
      name: 'Ram India Corp',
      url: 'https://ramindiacorp.com/',
      image: 'https://ramindiacorp.com/images/hero-r-hand.webp',
      telephone: site.phone,
      email: site.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'C.T.S. No. 860, 862/1 & 2, Bibwewadi',
        addressLocality: 'Pune',
        addressRegion: 'Maharashtra',
        postalCode: '411037',
        addressCountry: 'IN',
      },
    },
  ],
};

export default function Home() {
  useScrollAnimations();

  const [modalState, setModalState] = useState({
    isOpen: false,
    project: enquiryProjects[0],
    scheduleVisit: false,
    source: 'Modal',
  });

  const openEnquiry = useCallback((opts = {}) => {
    setModalState({
      isOpen: true,
      project: opts.project || enquiryProjects[0],
      scheduleVisit: Boolean(opts.scheduleVisit),
      source: opts.source || 'Modal',
    });
  }, []);

  const closeEnquiry = useCallback(() => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  return (
    <div className="min-h-screen bg-cream text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Header onOpenEnquiry={openEnquiry} />

      <main>
        <HeroSection onOpenEnquiry={openEnquiry} />
        <WhoWeAreSection />
        <StatsSection />
        <ProjectsSection onOpenEnquiry={openEnquiry} />
        <CompletedProjectsSection />
        <QuoteBannerSection />
        <PhilosophySection />
        <LivingSection onOpenEnquiry={openEnquiry} />
        <WhyRicSection />
        <JourneySection />
        <LeadershipSection />
        <ContactSection />
      </main>

      <Footer />

      <FloatingActions onOpenEnquiry={openEnquiry} />

      <Modal
        isOpen={modalState.isOpen}
        onClose={closeEnquiry}
        title="Enquire Now"
      >
        <p className="text-[11px] font-medium tracking-[0.22em] text-brand-blue uppercase">
          ENQUIRE NOW
        </p>
        <h3 className="mt-2 font-display text-2xl font-bold tracking-[0.04em] uppercase leading-tight text-ink">
          TELL US WHAT YOU&apos;RE LOOKING FOR.
        </h3>
        <p className="mt-2 mb-6 text-sm font-light text-muted">
          Our team will call you back to share brochures, floor plans and site-visit slots.
        </p>
        <EnquiryForm
          initialProject={modalState.project}
          initialScheduleVisit={modalState.scheduleVisit}
          source={modalState.source}
        />
      </Modal>
    </div>
  );
}
