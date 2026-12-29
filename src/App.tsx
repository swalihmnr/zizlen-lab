import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/navigation/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './sections/Hero/HeroSection';
import { ProductsSection } from './sections/Products/ProductsSection';
import { ServicesSection } from './sections/Services/ServicesSection';
import { TechnologiesSection } from './sections/Technologies/TechnologiesSection';
import { AboutSection } from './sections/About/AboutSection';
import { ContactSection } from './sections/Contact/ContactSection';

gsap.registerPlugin(ScrollTrigger);

const SectionDivider: React.FC = () => (
  <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
    <div className="h-px w-full bg-gradient-to-r from-transparent via-white/[0.09] to-transparent" />
  </div>
);

export const App: React.FC = () => {
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = progressBarRef.current;
    if (!bar) return;

    const ctx = gsap.context(() => {
      gsap.to(bar, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#080B18] text-[#F8FAFC]">
      {/* Subtle Top Scroll Progress Indicator */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left scale-x-0 bg-gradient-to-r from-[#8B5CF6] via-[#A78BFA] to-[#60A5FA]"
      />

      <Navbar />

      <main className="relative">
        <HeroSection />
        <SectionDivider />
        <ProductsSection />
        <SectionDivider />
        <ServicesSection />
        <SectionDivider />
        <TechnologiesSection />
        <SectionDivider />
        <AboutSection />
        <SectionDivider />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};

export default App;

