import Container from '../../components/layout/Container';
import Section from '../../components/layout/Section';
import SectionHeading from '../../components/layout/SectionHeading';
import Carousel from '../../components/ui/Carousel';
import ReraBadge from '../../components/ui/ReraBadge';
import { completedProjects } from '../../data/projects';

export default function CompletedProjectsSection() {
  return (
    <Section id="completed-projects" bg="ice" className="py-20 sm:py-28 xl:pt-[58px] xl:pb-[104px]">
      <Container>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="03 — COMPLETED PROJECTS"
            title="DELIVERED."
            accentTitle="LIVED IN."
            stacked
          />
          <p data-anim="up" className="max-w-sm text-sm font-light leading-relaxed text-muted xl:max-w-[390px] xl:leading-6">
            Homes across Pune that families have been living in for years — the clearest proof of
            the promises we make.
          </p>
        </div>

        <div className="mt-12">
          <Carousel
            totalItems={completedProjects.length}
            visibleCountLabel={5}
            ariaLabel="Completed projects by Ram India Corp"
          >
            {completedProjects.map((project) => (
              <article data-anim="up"
                key={project.id}
                className="w-[240px] shrink-0 sm:w-[250px]"
              >
                <div className="relative aspect-[7/9] w-full overflow-hidden bg-brand-blue">
                  {project.isLogoBlock ? (
                    <div className="flex h-full w-full items-end bg-brand-blue p-6">
                      <span className="text-4xl font-light tracking-tight text-white">
                        {project.logoText}
                      </span>
                    </div>
                  ) : (
                    <img
                      src={project.image}
                      width={project.width}
                      height={project.height}
                      loading="lazy"
                      alt={project.alt}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  )}

                  {project.badge && (
                    <span className="absolute top-0 right-0 bg-white px-3 py-1.5 text-[10px] font-medium tracking-[0.14em] text-ink uppercase">
                      {project.badge}
                    </span>
                  )}
                </div>

                <div className="mt-4">
                  <h3 className="font-display text-base font-bold tracking-[0.02em] text-ink uppercase xl:text-[19px]">
                    {project.name}
                  </h3>
                  <p className="mt-1 text-xs font-light text-muted">{project.location}</p>
                  <p className="mt-1 text-[10px] font-medium tracking-[0.14em] text-brand-blue uppercase">
                    {project.config}
                  </p>
                  <div className="mt-1.5">
                    <ReraBadge
                      reraNumber={project.reraNumber}
                      qrImage={project.qrImage}
                      compact
                    />
                  </div>
                </div>
              </article>
            ))}
          </Carousel>
        </div>
      </Container>
    </Section>
  );
}
