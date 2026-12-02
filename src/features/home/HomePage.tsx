import React, { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from './HeroSection';
import { AboutSection } from './AboutSection';
import { FormationSection } from './FormationSection';
import { MethodologySection } from './MethodologySection';
import { TeamSection } from './TeamSection';
import { GallerySection } from './GallerySection';
import { SponsorsSection } from './SponsorsSection';
import { EnrollmentSection } from './EnrollmentSection';
import { FAQSection } from './FAQSection';
import { LocationSection } from './LocationSection';
import type { SportCategory } from '@/data/categories';
import './formation.css';
import './hero.css';
import './team.css';

export const HomePage: React.FC = () => {
  const [consultation, setConsultation] = useState<{
    category: SportCategory;
  }>();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <HeroSection />
        <AboutSection />
        <FormationSection
          media={__FORMATION_MEDIA__}
          onConsult={(category) => setConsultation({ category })}
        />
        <MethodologySection />
        {__TEAM_PRESENTATION__.profiles.length > 0 && (
          <TeamSection {...__TEAM_PRESENTATION__} />
        )}
        <GallerySection gallery={__GALLERY__} />
        <SponsorsSection wall={__SPONSOR_WALL__} />
        <EnrollmentSection consultation={consultation} />
        <FAQSection />
        <LocationSection />
      </main>
      <Footer />
    </div>
  );
};
