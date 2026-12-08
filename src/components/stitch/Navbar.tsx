'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { IMAGES, NAV_LINKS } from '@/components/stitch/portfolio-data';
import IllustrationImage from './IllustrationImage';
import { useOverlayA11y } from './useOverlayA11y';

interface NavbarProps {
  onOpenContact: () => void;
}

export default function Navbar({ onOpenContact }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen((prev) => !prev);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const drawerRef = useOverlayA11y(mobileMenuOpen, closeMobileMenu, { lockScroll: false });

  return (
    <header className="sticky top-0 z-40 bg-midnight-navy border-b border-light-outline">
      <div className="max-w-6xl mx-auto px-gutter-md md:px-page-margin py-3 md:py-gutter-md flex items-center justify-between gap-gutter-sm md:gap-8">
        <a
          href="#top"
          className="flex items-center gap-gutter-sm group whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-chartreuse rounded-[6px]"
        >
          <span className="w-8 h-8 md:w-9 md:h-9 shrink-0 inline-flex items-center justify-center">
            <IllustrationImage
              src={IMAGES.logo.src}
              alt={IMAGES.logo.alt}
              width={IMAGES.logo.width}
              height={IMAGES.logo.height}
              priority
              className="w-full h-full object-contain mix-blend-lighten transition-transform duration-state-change ease-state-change group-hover:scale-105"
            />
          </span>
          <span className="font-headline text-title-md text-ice-blue">
            giffariz
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-gutter-xl"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-label text-label-lg text-ice-blue hover:opacity-75 hover:underline underline-offset-4 transition-opacity duration-state-change whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-chartreuse rounded-[6px]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={onOpenContact}
            className="inline-flex items-center justify-center rounded-full bg-chartreuse text-on-chartreuse border-2 border-midnight-navy px-4 py-2 md:px-6 md:py-2.5 font-label text-label-sm md:text-label-lg whitespace-nowrap shrink-0 transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 active:translate-y-0 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chartreuse cursor-pointer"
          >
            Tell Me Your Idea
          </button>

          <button
            type="button"
            onClick={toggleMobileMenu}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobileNavDrawer"
            className="md:hidden w-10 h-10 rounded-full border border-ice-blue/40 text-ice-blue flex items-center justify-center hover:bg-light-primary-container transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chartreuse cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          ref={drawerRef}
          id="mobileNavDrawer"
          aria-label="Mobile navigation"
          tabIndex={-1}
          className="md:hidden absolute inset-x-0 top-full border-y border-light-outline bg-midnight-navy px-gutter-md py-3 flex flex-col gap-gutter-sm shadow-[0_28px_48px_-16px_rgba(2,4,18,0.85)] focus:outline-none"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMobileMenu}
              className="font-label text-label-lg text-ice-blue min-h-11 flex items-center px-1 hover:opacity-75 transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chartreuse rounded-[6px]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
