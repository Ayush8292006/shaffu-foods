import React from 'react';
import HeroSection from '../components/sections/HeroSection';
import MarqueeStrip from '../components/sections/MarqueeStrip';
import MenuShowcaseSection from '../components/sections/MenuShowcaseSection';
import ReadyIn3StepsSection from '../components/sections/ReadyIn3StepsSection';
import WhyCurriiesSection from '../components/sections/WhyCurriiesSection';
import OccasionsAndPairingSection from '../components/sections/OccasionsAndPairingSection';
import WhereToBuySection from '../components/sections/WhereToBuySection';
import BusinessAndStatsSection from '../components/sections/BusinessAndStatsSection';
import ReviewsAndFaqSection from '../components/sections/ReviewsAndFaqSection';
import { AboutSection, ContactSection } from '../components/sections/AboutAndContactSection';

export default function HomePage({ introDone }) {
  return (
    <main>
      <HeroSection introDone={introDone} />
      <MarqueeStrip />
      <MenuShowcaseSection />
      <ReadyIn3StepsSection />
      <WhyCurriiesSection />
      <OccasionsAndPairingSection />
      <WhereToBuySection />
      <BusinessAndStatsSection />
      <ReviewsAndFaqSection />
      <AboutSection />
      <ContactSection />
    </main>
  );
}
