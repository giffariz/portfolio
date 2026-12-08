'use client';

import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { CASE_STUDIES, type CaseStudy } from '@/components/stitch/portfolio-data';
import { usePresence } from './usePresence';
import { useOverlayA11y } from './useOverlayA11y';

interface CaseModalProps {
  projectKey: 'star' | 'ocean' | null;
  onClose: () => void;
}

export default function CaseModal({ projectKey, onClose }: CaseModalProps) {
  const { mounted, closing } = usePresence(Boolean(projectKey), 150);
  const panelRef = useOverlayA11y(mounted, onClose);
  const [data, setData] = useState<CaseStudy | null>(null);
  // The rule under the title only earns its place once content is scrolled beneath it.
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (projectKey) setData(CASE_STUDIES[projectKey]);
  }, [projectKey]);

  if (!mounted || !data) return null;

  return (
    <div
      onClick={onClose}
      className={`fixed inset-0 z-50 bg-light-scrim/70 flex items-center justify-center p-gutter-md md:p-gutter-lg ${
        closing ? 'stitch-backdrop-out' : 'stitch-backdrop-in'
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="caseModalTitle"
    >
      <div
        ref={panelRef}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className={`bg-ice-blue text-midnight-navy border-2 border-midnight-navy rounded-[32px] max-w-lg w-full max-h-[85dvh] md:max-h-full overflow-hidden flex flex-col shadow-xl focus:outline-none ${
          closing ? 'stitch-panel-out' : 'stitch-panel-in'
        }`}
      >
        <div
          className={`flex items-start justify-between gap-gutter-md px-6 md:px-8 pt-6 md:pt-8 pb-3 md:pb-4 border-b shrink-0 transition-colors ${
            isScrolled ? 'border-midnight-navy/15' : 'border-transparent'
          }`}
        >
          <h3
            id="caseModalTitle"
            className="font-headline text-headline-md text-midnight-navy"
          >
            {data.title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full border-2 border-midnight-navy inline-flex items-center justify-center hover:bg-light-surface-container-high transition-colors shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-midnight-navy cursor-pointer"
          >
            <X className="w-4 h-4 text-midnight-navy" aria-hidden="true" />
          </button>
        </div>

        <div
          onScroll={(e) => setIsScrolled(e.currentTarget.scrollTop > 2)}
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-6 md:px-8 py-4 md:py-5 flex flex-col gap-gutter-md"
        >
          <span className="self-start inline-block rounded-2xl border border-midnight-navy/25 bg-light-surface-container-high px-3 py-1 font-label text-label-sm text-midnight-navy/75 text-balance">
            {data.tag}
          </span>

          <p className="font-body text-body-md text-midnight-navy/90 text-pretty">
            {data.body}
          </p>

          <ul className="flex flex-col gap-2 border-t border-midnight-navy/20 pt-3">
            {data.highlights.map((highlight) => (
              <li
                key={highlight}
                className="font-body text-body-sm text-midnight-navy/85 flex items-start gap-2"
              >
                <span
                  className="mt-1.5 w-1.5 h-1.5 rounded-full bg-electric-blue shrink-0"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5">
            {data.stack.map((item) => (
              <span
                key={item}
                className="inline-flex items-center rounded-2xl border border-midnight-navy/25 bg-light-surface-container-high px-3 py-1 font-label text-label-sm text-midnight-navy/75"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-midnight-navy/20 px-6 md:px-8 pt-4 md:pt-5 pb-6 md:pb-8 shrink-0">
          {data.href && (
            <a
              href={data.href}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border-2 border-midnight-navy px-4 py-2.5 font-label text-label-lg whitespace-nowrap shrink-0 transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-midnight-navy cursor-pointer"
            >
              Visit live site
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-full bg-chartreuse text-on-chartreuse border-2 border-midnight-navy px-6 py-2.5 font-label text-label-lg whitespace-nowrap shrink-0 transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-midnight-navy cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
