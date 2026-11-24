import React from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from './HeroSection';
import { AboutSection } from './AboutSection';
import { FormationSection } from './FormationSection';
import { MethodologySection } from './MethodologySection';
import { CompetitionsSection } from './CompetitionsSection';
import { AthletesSection } from './AthletesSection';
import { GallerySection } from './GallerySection';
import { SponsorsSection } from './SponsorsSection';
import { EnrollmentSection } from './EnrollmentSection';
import { FAQSection } from './FAQSection';
import { LocationSection } from './LocationSection';

export const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between">
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <HeroSection />
        <AboutSection />
        <FormationSection />
        <MethodologySection />
        <CompetitionsSection />
        <AthletesSection />
        <GallerySection />
        <SponsorsSection wall={__SPONSOR_WALL__} />
        <EnrollmentSection />
        <FAQSection />
        <LocationSection />
      </main>
      <Footer />
    </div>
  );
};
