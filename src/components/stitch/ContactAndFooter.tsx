'use client';

import { useState } from 'react';
import {
  ArrowUpRight,
  Briefcase,
  Camera,
  Check,
  Code,
  Copy,
  FileText,
} from 'lucide-react';
import { IMAGES, PORTFOLIO_EMAIL, SOCIAL_LINKS } from '@/components/stitch/portfolio-data';
import IllustrationImage from './IllustrationImage';

interface ContactAndFooterProps {
  onOpenContact: () => void;
}

function SocialIcon({
  icon,
}: {
  icon: 'code' | 'briefcase' | 'camera' | 'file';
}) {
  switch (icon) {
    case 'code':
      return <Code className="w-4 h-4 md:w-5 md:h-5" aria-hidden="true" />;
    case 'briefcase':
      return <Briefcase className="w-4 h-4 md:w-5 md:h-5" aria-hidden="true" />;
    case 'camera':
      return <Camera className="w-4 h-4 md:w-5 md:h-5" aria-hidden="true" />;
    case 'file':
      return <FileText className="w-4 h-4 md:w-5 md:h-5" aria-hidden="true" />;
  }
}

export default function ContactAndFooter({
  onOpenContact,
}: ContactAndFooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(PORTFOLIO_EMAIL);
      }
    } catch {
      // Clipboard API may be unavailable in restricted contexts; still provide immediate confirmation
    }
    setCopied(true);
    window.setTimeout(() => {
      setCopied(false);
    }, 1800);
  };

  return (
    <>
      {/* Section 8: Contact & Social Network */}
      <section
        id="contact"
        className="bg-midnight-navy text-ice-blue py-14 md:py-20 px-gutter-md md:px-0"
      >
        <div className="max-w-5xl mx-auto md:px-page-margin">
          <div className="max-w-4xl mx-auto flex flex-col gap-gutter-lg md:gap-gutter-xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md border-b-2 border-ice-blue pb-gutter-lg">
              <div>
                <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-ice-blue text-balance">
                  Let&apos;s Connect
                </h2>
                <p className="font-body text-body-md text-ice-blue/85 text-pretty mt-gutter-xs">
                  Drop a note at {PORTFOLIO_EMAIL} or reach out on any channel
                  below.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-gutter-sm self-start md:self-auto">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-gutter-xs rounded-full bg-midnight-navy text-ice-blue border-2 border-ice-blue px-5 py-2.5 font-label text-label-lg whitespace-nowrap shrink-0 transition-opacity duration-state-change hover:opacity-80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chartreuse cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-chartreuse" aria-hidden="true" />
                  ) : (
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  )}
                  <span>{copied ? 'Copied!' : 'Copy Email'}</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex items-center justify-center rounded-full bg-chartreuse text-on-chartreuse border-2 border-midnight-navy px-6 py-2.5 font-label text-label-lg whitespace-nowrap shrink-0 transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chartreuse cursor-pointer"
                >
                  Send a Message
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-sm md:gap-gutter-md items-stretch">
              {SOCIAL_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-full bg-ice-blue text-midnight-navy rounded-[24px] p-4 md:p-gutter-lg border-2 border-ice-blue transition-transform duration-state-change ease-state-change hover:-translate-y-1 flex flex-col justify-between gap-gutter-md md:gap-gutter-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chartreuse"
                >
                  <div className="flex items-center justify-between gap-gutter-xs md:gap-gutter-sm">
                    <div className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-midnight-navy text-ice-blue flex items-center justify-center shrink-0">
                      <SocialIcon icon={item.icon} />
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-midnight-navy shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-headline text-title-md text-midnight-navy">
                      {item.label}
                    </h3>
                    <span className="font-body text-body-sm text-midnight-navy/70 block mt-0.5 truncate">
                      {item.handle}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-2 border-midnight-navy bg-ice-blue text-midnight-navy overflow-hidden">
        <div className="w-full grid grid-cols-1 md:grid-cols-12 items-end">
          <div className="order-2 md:order-1 md:col-span-5 px-gutter-md pt-6 pb-8 md:px-page-margin md:py-10 md:pl-16 lg:pl-24 md:pr-gutter-lg flex flex-col items-start self-center">
            <div className="flex items-center gap-gutter-sm">
              <div className="w-9 h-9 rounded-full bg-midnight-navy flex items-center justify-center shrink-0 overflow-hidden">
                <IllustrationImage
                  src={IMAGES.logo.src}
                  alt={IMAGES.logo.alt}
                  width={48}
                  height={48}
                  sizes="36px"
                  className="w-6 h-6 object-contain mix-blend-lighten"
                />
              </div>
              <div>
                <p className="font-display text-title-md text-midnight-navy leading-none">
                  giffariz
                </p>
                <p className="font-body text-body-sm text-midnight-navy/75 mt-1">
                  © Giffari Zakawaly
                </p>
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2 md:col-span-7 w-full self-end overflow-hidden">
            <div className="relative w-full h-20 sm:h-28 md:h-36">
              <IllustrationImage
                src={IMAGES.footerFeet.src}
                alt={IMAGES.footerFeet.alt}
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-cover object-bottom scale-[1.15] md:scale-[1.18] origin-bottom-right mix-blend-multiply brightness-105 contrast-110 select-none pointer-events-none"
              />
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
