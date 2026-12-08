'use client';

import { Code2, Layers } from 'lucide-react';
import { IMAGES, PRINCIPLES } from '@/components/stitch/portfolio-data';
import IllustrationImage from './IllustrationImage';

interface PrinciplesAndCollaborationProps {
  onOpenContact: () => void;
}

export default function PrinciplesAndCollaboration({
  onOpenContact,
}: PrinciplesAndCollaborationProps) {
  return (
    <>
      {/* Section 6: Engineering Principles Banner */}
      <section
        id="writing"
        className="relative bg-electric-blue text-ice-blue py-14 md:py-20 px-gutter-md md:px-0 overflow-hidden"
      >
        <div className="relative max-w-5xl mx-auto md:px-page-margin">
          <div className="text-center mb-8 md:mb-10">
            <h2 className="font-display font-extrabold text-[clamp(2.5rem,13vw,6rem)] leading-[0.95] tracking-[-0.03em] text-ice-blue block select-none">
              codewithcare
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md md:gap-gutter-lg max-w-4xl mx-auto">
            {PRINCIPLES.map((principle) => (
              <article
                key={principle.id}
                className="bg-ice-blue text-midnight-navy border-2 border-midnight-navy rounded-[24px] p-6 md:p-8 flex flex-col items-start gap-gutter-md"
              >
                <div className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-ice-blue flex items-center justify-center border-2 border-midnight-navy shrink-0">
                  {principle.icon === 'code' ? (
                    <Code2
                      className="w-5 h-5 md:w-6 md:h-6 text-midnight-navy"
                      aria-hidden="true"
                    />
                  ) : (
                    <Layers
                      className="w-5 h-5 md:w-6 md:h-6 text-midnight-navy"
                      aria-hidden="true"
                    />
                  )}
                </div>
                <h3 className="font-headline text-headline-md text-midnight-navy">
                  {principle.title}
                </h3>
                <p className="font-body text-body-md text-midnight-navy/85 text-pretty">
                  {principle.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Building Together */}
      <section className="bg-ice-blue text-midnight-navy overflow-hidden">
        <div className="w-full grid grid-cols-1 md:grid-cols-12 items-center">
          <div className="md:col-span-7 w-full">
            <IllustrationImage
              src={IMAGES.workspaceDesktop.src}
              alt={IMAGES.workspaceDesktop.alt}
              width={IMAGES.workspaceDesktop.width}
              height={IMAGES.workspaceDesktop.height}
              sizes="(max-width: 768px) 100vw, 58vw"
              className="w-full h-auto block object-contain ink-on-light"
            />
          </div>
          <div className="md:col-span-5 px-gutter-md py-10 md:px-page-margin md:py-20 md:pl-gutter-xl md:pr-16 lg:pr-24 flex flex-col items-start gap-gutter-md">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-midnight-navy text-balance">
              Building Together
            </h2>
            <p className="font-body text-body-md text-midnight-navy/90 text-pretty">
              Open to new frontend challenges, product collaborations, or your
              next build. Let&apos;s turn your idea into a fast, well-structured
              interface.
            </p>
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center justify-center rounded-full bg-chartreuse text-on-chartreuse border-2 border-midnight-navy px-6 py-2.5 font-label text-label-lg whitespace-nowrap shrink-0 transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-midnight-navy cursor-pointer"
            >
              Tell Me Your Idea
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
