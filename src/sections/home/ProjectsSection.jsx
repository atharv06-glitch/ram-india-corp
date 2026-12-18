import { useState } from 'react';
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react';
import Container from '../../components/layout/Container';
import Section from '../../components/layout/Section';
import SectionHeading from '../../components/layout/SectionHeading';
import Tabs from '../../components/ui/Tabs';
import ReraBadge from '../../components/ui/ReraBadge';
import {
  featuredProject,
  projectTabs,
  projectList,
  completedProjects,
} from '../../data/projects';

export default function ProjectsSection({ onOpenEnquiry }) {
  const [activeTab, setActiveTab] = useState('Ongoing');
  const [slideIdx, setSlideIdx] = useState(0);
  const [hoveredId, setHoveredId] = useState(null);

  const gallery = featuredProject.gallery;
  const currentSlide = gallery[slideIdx];

  const prevSlide = () => setSlideIdx((i) => (i - 1 + gallery.length) % gallery.length);
  const nextSlide = () => setSlideIdx((i) => (i + 1) % gallery.length);

  // Filter rows based on selected tab
  const filteredRows = (() => {
    if (activeTab === 'Completed') {
      return completedProjects.slice(0, 4).map((p, idx) => ({
        index: String(idx + 1).padStart(2, '0'),
        id: p.id,
        name: p.name,
        location: p.location,
        config: p.config,
        category: 'RESIDENTIAL',
        image: p.image || '/images/palm-drive.webp',
        width: p.width || 1080,
        height: p.height || 1350,
        alt: p.alt || p.name,
        reraNumber: p.reraNumber,
        qrImage: p.qrImage,
      }));
    }
    if (activeTab === 'Residential') {
      return projectList.filter((p) => p.category === 'RESIDENTIAL');
    }
    if (activeTab === 'Commercial') {
      return projectList.filter((p) => p.category === 'COMMERCIAL');
    }
    return projectList;
  })();

  const scrollToCompleted = (e) => {
    e.preventDefault();
    const el = document.getElementById('completed-projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <Section id="projects" bg="white" className="py-20 sm:py-28 xl:pt-[96px] xl:pb-[162px]">
      <Container>
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end xl:mb-[84px]">
          <SectionHeading
            eyebrow="02 — OUR PROJECTS"
            title="ADDRESSES"
            accentTitle="IN THE MAKING."
            stacked
            className="max-w-lg xl:max-w-3xl"
          />
          <div className="xl:hidden">
            <Tabs tabs={projectTabs} activeTab={activeTab} onChange={setActiveTab} />
          </div>
        </div>

        {/* Featured Palm Drive Block */}
        <div className="mt-12 grid grid-cols-1 overflow-hidden bg-ice lg:grid-cols-12 xl:mt-0 xl:grid-cols-[796fr_464fr] xl:bg-transparent">
          <div data-anim="reveal" className="relative lg:col-span-8 xl:col-span-1 xl:h-[570px]">
            <img
              src={currentSlide.src}
              srcSet={currentSlide.srcSet}
              sizes="(max-width: 1024px) 100vw, 65vw"
              width={currentSlide.width}
              height={currentSlide.height}
              loading="lazy"
              alt={currentSlide.alt}
              className="aspect-[16/11] h-full w-full object-cover xl:aspect-auto"
            />

            <span className="absolute top-5 left-5 inline-flex items-center gap-2 bg-white px-3.5 py-2 text-[10px] font-medium tracking-[0.18em] text-ink uppercase shadow-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              {featuredProject.badge}
            </span>

            <div className="absolute bottom-5 left-5 bg-navy/70 px-3 py-1.5 text-xs font-medium tracking-[0.2em] text-white backdrop-blur-sm">
              {String(slideIdx + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}
            </div>

            <div className="absolute right-0 bottom-0 flex">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous Palm Drive image"
                className="flex h-12 w-12 cursor-pointer items-center justify-center bg-navy/85 text-white transition-colors hover:bg-navy"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next Palm Drive image"
                className="flex h-12 w-12 cursor-pointer items-center justify-center bg-brand-blue text-white transition-colors hover:bg-[#165896]"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div data-anim="right" className="flex flex-col lg:col-span-4 xl:col-span-1">
            <div className="hidden pb-7 xl:block">
              <Tabs
                tabs={projectTabs}
                activeTab={activeTab}
                onChange={setActiveTab}
                className="w-full xl:flex-nowrap [&>button]:flex-auto [&>button]:!px-2"
              />
            </div>
          <div className="flex flex-1 flex-col justify-between bg-ice p-7 sm:p-10 xl:px-[59px] xl:py-8">
            <div>
              <p className="text-[10px] font-medium tracking-[0.22em] text-brand-blue uppercase">
                {featuredProject.eyebrow}
              </p>
              <h3 className="mt-3 font-display text-4xl font-bold tracking-[0.04em] uppercase leading-[1.04] text-ink sm:text-[42px] xl:text-[56px]">
                PALM
                <br />
                DRIVE
              </h3>
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-light text-muted">
                <MapPin className="h-3.5 w-3.5 text-brand-blue" aria-hidden="true" />
                <span>{featuredProject.location}</span>
              </p>

              <dl className="mt-7 divide-y xl:mt-4 divide-ink/10 border-t border-b border-ink/10 text-xs">
                <div className="flex items-center justify-between py-3.5 xl:py-2.5">
                  <dt className="font-light text-muted">Configuration</dt>
                  <dd className="font-medium text-ink">{featuredProject.config}</dd>
                </div>
                <div className="flex items-center justify-between py-3.5 xl:py-2.5">
                  <dt className="font-light text-muted">Category</dt>
                  <dd className="font-medium text-ink">{featuredProject.category}</dd>
                </div>
                <div className="flex items-center justify-between py-3.5 xl:py-2.5">
                  <dt className="font-light text-muted">Status</dt>
                  <dd className="font-medium text-ink">{featuredProject.status}</dd>
                </div>
              </dl>

              <div className="mt-4">
                <ReraBadge
                  reraNumber={featuredProject.reraNumber}
                  qrImage={featuredProject.qrImage}
                />
              </div>
            </div>

            <div className="mt-8 space-y-3 xl:mt-4">
              <button
                type="button"
                onClick={() =>
                  onOpenEnquiry?.({
                    project: 'Palm Drive — Kharadi',
                    source: 'Featured Enquire about Palm Drive',
                  })
                }
                className="flex w-full cursor-pointer items-center justify-between bg-brand-blue px-5 py-4 text-xs font-medium text-white transition-colors hover:bg-[#165896]"
              >
                <span>Enquire about Palm Drive</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onOpenEnquiry?.({
                      project: 'Palm Drive — Kharadi',
                      source: 'Palm Drive Request Brochure',
                    })
                  }
                  className="cursor-pointer border border-ink/15 bg-white px-3 py-3 text-center text-xs font-medium text-ink transition-colors hover:border-ink"
                >
                  Request Brochure
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenEnquiry?.({
                      project: 'Palm Drive — Kharadi',
                      source: 'Palm Drive Floor Plans',
                    })
                  }
                  className="cursor-pointer border border-ink/15 bg-white px-3 py-3 text-center text-xs font-medium text-ink transition-colors hover:border-ink"
                >
                  Floor Plans
                </button>
              </div>
            </div>
          </div>
          </div>
        </div>

        {/* Project List Table */}
        <div
          onMouseLeave={() => setHoveredId(null)}
          className="mt-12 divide-y divide-ink/10 border-t border-b border-ink/10"
        >
          {filteredRows.map((proj) => {
            const isHighlighted = hoveredId === proj.id;
            return (
              <div data-anim="up"
                key={proj.id}
                onMouseEnter={() => setHoveredId(proj.id)}
                className={`group relative grid grid-cols-1 items-center gap-4 px-5 py-6 transition-colors duration-200 md:grid-cols-12 md:px-7 xl:-mx-[30px] xl:min-h-[89px] xl:grid-cols-[83fr_502fr_225fr_255fr_195fr] xl:gap-0 xl:px-[30px] ${
                  isHighlighted ? 'bg-navy text-white' : 'bg-white text-ink hover:bg-ice/60'
                }`}
              >
                <div className="flex items-center gap-6 md:col-span-5 xl:contents">
                  <span
                    className={`text-xs font-medium tracking-[0.12em] ${
                      isHighlighted ? 'text-white/60' : 'text-muted'
                    }`}
                  >
                    {proj.index}
                  </span>
                  <div>
                    <h4 className="text-xl font-light tracking-[-0.01em] sm:text-2xl lg:text-xl xl:text-[30px]">
                      {proj.name}
                    </h4>
                    <div className="mt-1">
                      <ReraBadge
                        reraNumber={proj.reraNumber}
                        qrImage={proj.qrImage}
                        compact
                        theme={isHighlighted ? 'dark' : 'light'}
                      />
                    </div>
                  </div>
                </div>

                {/* Hover Floating Preview Image */}
                <div
                  className={`pointer-events-none hidden transition-opacity duration-200 lg:absolute lg:top-5 lg:left-[calc(41.666%-6.5rem)] xl:left-[32%] lg:z-20 lg:block ${
                    isHighlighted ? 'lg:opacity-100' : 'lg:opacity-0'
                  }`}
                >
                  <div className="relative h-32 w-24 xl:h-[211px] xl:w-[165px] overflow-hidden shadow-2xl">
                    <img
                      src={proj.image}
                      width={proj.width}
                      height={proj.height}
                      loading="lazy"
                      alt={proj.alt}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute bottom-2 left-2 bg-white px-2 py-1 text-[9px] font-medium tracking-[0.08em] text-ink uppercase xl:tracking-[0.18em]">
                      VIEW PROJECT
                    </span>
                  </div>
                </div>

                <div
                  className={`text-xs font-light md:col-span-2 xl:col-span-1 xl:text-[13px] ${
                    isHighlighted ? 'text-white/80' : 'text-muted'
                  }`}
                >
                  {proj.location}
                </div>

                <div
                  className={`text-xs font-light md:col-span-2 xl:col-span-1 xl:text-[13px] ${
                    isHighlighted ? 'text-white/80' : 'text-muted'
                  }`}
                >
                  {proj.config}
                </div>

                <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end xl:col-span-1">
                  <span
                    className={`text-[10px] font-medium tracking-[0.2em] uppercase ${
                      isHighlighted ? 'text-light-blue' : 'text-muted'
                    }`}
                  >
                    {proj.category}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenEnquiry?.({
                        project: proj.enquiryLabel || `${proj.name} — ${proj.location}`,
                        source: `Project Row ${proj.name}`,
                      })
                    }
                    aria-label={`Enquire about ${proj.name}`}
                    className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                      isHighlighted
                        ? 'border-light-blue bg-light-blue text-navy'
                        : 'border-ink/15 text-ink group-hover:border-ink'
                    }`}
                  >
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div data-anim="up" className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-xs font-light text-muted">
            Residential projects across prime Pune locations. RERA details available on each project
            page.
          </p>
          <a
            href="/projects"
            onClick={scrollToCompleted}
            className="inline-flex items-center gap-2 border-b border-ink/30 pb-1 text-xs font-medium text-ink transition-colors hover:border-brand-blue hover:text-brand-blue"
          >
            <span>View all projects</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </Section>
  );
}
