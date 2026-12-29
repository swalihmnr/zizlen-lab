import React, { Suspense, lazy, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowRight, Sparkles } from 'lucide-react';
import { GlassButton } from '../../components/ui/GlassButton';
import { ErrorBoundary } from '../../components/ui/ErrorBoundary';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useReducedMotion } from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

const HeroUniverse = lazy(() => import('../../components/3d/HeroUniverse'));

const HeroFallback: React.FC = () => (
  <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#080B18]">
    <div className="ambient-orb h-[420px] w-[420px] bg-[#8B5CF6]/25 md:translate-x-48" />
    <div className="absolute h-72 w-72 rounded-full border border-[#A78BFA]/25 bg-gradient-to-br from-[#A78BFA]/20 via-[#8B5CF6]/10 to-transparent shadow-violet-glow md:translate-x-48" />
  </div>
);

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef<number>(0);

  const { isMobile, supportsWebGL, dpr, particleCount } = useDeviceCapabilities();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });

      if (!reducedMotion && contentRef.current) {
        gsap.to(contentRef.current, {
          y: -64,
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-[#080B18]"
    >
      {/* Atmospheric Radial Glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="ambient-orb absolute -left-32 top-1/4 h-[460px] w-[460px] bg-[#8B5CF6]/15" />
        <div className="ambient-orb absolute right-[-60px] top-[-60px] h-[520px] w-[520px] bg-[#6366F1]/14" />
        <div className="noise-overlay absolute inset-0 opacity-60" />
      </div>

      {/* Full-Screen Interactive 3D Universe */}
      <div className="absolute inset-0 z-0">
        {supportsWebGL ? (
          <ErrorBoundary fallback={<HeroFallback />}>
            <Suspense fallback={<HeroFallback />}>
              <HeroUniverse
                scrollProgressRef={scrollProgressRef}
                reducedMotion={reducedMotion}
                isMobile={isMobile}
                dpr={dpr}
                particleCount={particleCount}
              />
            </Suspense>
          </ErrorBoundary>
        ) : (
          <HeroFallback />
        )}
      </div>

      {/* Soft Left Readability Vignette */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#080B18]/85 via-[#080B18]/45 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-40 bg-gradient-to-t from-[#080B18] to-transparent" />

      {/* Hero Editorial Content */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-center px-5 pb-20 pt-32 sm:px-8 lg:px-10"
      >
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="glass-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#A78BFA]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Zizlen Lab • Independent Software Studio
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 font-display text-5xl font-semibold leading-[1.02] tracking-tight text-[#F8FAFC] sm:text-6xl lg:text-[4.65rem]"
          >
            Building <span className="text-subtle-gradient">Digital</span>
            <br />
            Experiences.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#94A3B8] sm:text-lg"
          >
            Crafting powerful software products, intelligent applications, and scalable digital
            solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <GlassButton
              href="#products"
              variant="primary"
              size="lg"
              icon={<ArrowRight className="h-4 w-4" />}
            >
              Explore Products
            </GlassButton>
            <GlassButton
              href="#contact"
              variant="secondary"
              size="lg"
              icon={<ArrowDownRight className="h-4 w-4 text-[#A78BFA]" />}
            >
              Get in Touch
            </GlassButton>
          </motion.div>

          {/* Minimal Studio Signal Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/[0.08] pt-6"
          >
            {[
              { value: '05', label: 'Digital Products' },
              { value: '07', label: 'Core Services' },
              { value: 'Full-Stack', label: 'SaaS & Applied AI' },
            ].map((item) => (
              <div key={item.label}>
                <p className="font-display text-xl font-semibold text-[#F8FAFC]">{item.value}</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#64748B]">
                  {item.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.a
        href="#products"
        aria-label="Scroll to products"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.85 }}
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#94A3B8] transition hover:text-[#F8FAFC] sm:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.26em]">Scroll</span>
        <span className="flex h-8 w-5 items-start justify-center rounded-full border border-white/20 p-1">
          <motion.span
            animate={reducedMotion ? undefined : { y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="h-1.5 w-1.5 rounded-full bg-[#A78BFA]"
          />
        </span>
      </motion.a>
    </section>
  );
};

