'use client';

import { ArrowRight } from 'lucide-react';
import { CASE_STUDIES, COMPANION_BADGES } from '@/components/stitch/portfolio-data';
import IllustrationImage from './IllustrationImage';

interface ProjectsSectionProps {
  onSelectProject: (key: 'star' | 'ocean') => void;
}

export default function ProjectsSection({
  onSelectProject,
}: ProjectsSectionProps) {
  const projectList = [CASE_STUDIES.star, CASE_STUDIES.ocean];

  return (
    <section
      id="projects"
      className="relative py-16 md:py-24 px-gutter-md md:px-0 bg-midnight-navy text-ice-blue overflow-hidden"
    >
      <div className="relative max-w-5xl mx-auto md:px-page-margin flex flex-col gap-20">
        <div className="pt-8 md:pt-10">
          <div className="relative bg-electric-blue text-ice-blue rounded-[32px] px-5 pt-14 pb-8 md:px-8 md:pt-16 md:pb-12 text-center max-w-4xl mx-auto">
            <div className="flex items-center justify-center -space-x-2.5 md:-space-x-3 -mt-20 md:-mt-24 mb-5 md:mb-6">
              {COMPANION_BADGES.map((badge) => (
                <div
                  key={badge.alt}
                  className="w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-midnight-navy bg-ice-blue overflow-hidden shrink-0"
                >
                  <IllustrationImage
                    src={badge.src}
                    alt={badge.alt}
                    width={128}
                    height={128}
                    sizes="64px"
                    className="w-full h-full object-cover ink-on-light"
                  />
                </div>
              ))}
            </div>

            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-ice-blue mb-2 md:mb-3 text-balance">
              Shipped Work
            </h2>
            <p className="font-body text-body-md text-ice-blue max-w-lg mx-auto mb-6 md:mb-8 text-pretty">
              Selected enterprise platforms and personal web builds—shaped for
              clarity, daily speed, and long-term maintainability.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md text-left mb-6 md:mb-8">
              {projectList.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project.id)}
                  className="bg-ice-blue text-midnight-navy rounded-[16px] p-5 md:p-gutter-lg border-2 border-ice-blue transition-transform duration-state-change ease-state-change hover:-translate-y-1 active:scale-[0.99] text-left flex flex-col justify-between gap-gutter-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chartreuse cursor-pointer"
                >
                  <div>
                    <h3 className="font-headline text-headline-md text-midnight-navy mb-0.5">
                      {project.title}
                    </h3>
                    <span className="font-body text-body-sm text-midnight-navy/70 block mb-2.5 md:mb-3">
                      {project.subtitle}
                    </span>
                    <p className="font-body text-body-sm text-midnight-navy/90">
                      {project.summary}
                    </p>
                  </div>
                  <span className="font-label text-label-sm text-midnight-navy inline-flex items-center gap-1 whitespace-nowrap shrink-0">
                    Inspect project
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>

            <a
              href="#experience"
              className="inline-flex items-center justify-center rounded-full bg-chartreuse text-on-chartreuse border-2 border-midnight-navy px-6 py-2.5 font-label text-label-lg whitespace-nowrap shrink-0 transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chartreuse"
            >
              See Experience
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
