'use client';

import { useState } from 'react';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import StorySection from './StorySection';
import ProjectsSection from './ProjectsSection';
import ExperienceSections from './ExperienceSections';
import PrinciplesAndCollaboration from './PrinciplesAndCollaboration';
import ContactAndFooter from './ContactAndFooter';
import CaseModal from './CaseModal';
import ContactModal from './ContactModal';

export default function PortfolioClient() {
  const [activeCaseKey, setActiveCaseKey] = useState<'star' | 'ocean' | null>(
    null
  );
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <>
      <div className="min-h-screen flex flex-col bg-midnight-navy">
        <Navbar onOpenContact={() => setIsContactOpen(true)} />

        <main id="top" className="flex-1">
          <HeroSection />
          <StorySection />
          <ProjectsSection onSelectProject={(key) => setActiveCaseKey(key)} />
          <ExperienceSections />
          <PrinciplesAndCollaboration
            onOpenContact={() => setIsContactOpen(true)}
          />
          <ContactAndFooter onOpenContact={() => setIsContactOpen(true)} />
        </main>

        <CaseModal
          projectKey={activeCaseKey}
          onClose={() => setActiveCaseKey(null)}
        />
        <ContactModal
          isOpen={isContactOpen}
          onClose={() => setIsContactOpen(false)}
        />
      </div>
    </>
  );
}
