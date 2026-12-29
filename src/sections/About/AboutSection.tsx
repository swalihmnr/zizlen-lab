import React, { Suspense, lazy } from 'react';
import { Compass, ShieldCheck, Zap } from 'lucide-react';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { ScrollReveal } from '../../components/animations/ScrollReveal';
import { ErrorBoundary } from '../../components/ui/ErrorBoundary';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const ArchitecturalPrism = lazy(() => import('../../components/3d/ArchitecturalPrism'));

const pillars = [
  {
    icon: Compass,
    title: 'Product-First Thinking',
    description:
      'Every architecture choice starts with real users and operational clarity, never hype or unnecessary complexity.',
  },
  {
    icon: ShieldCheck,
    title: 'Built for Reliability',
    description:
      'Clean TypeScript contracts, thoughtful data models, and observable APIs keep mission-critical systems calm under load.',
  },
  {
    icon: Zap,
    title: 'Craft & Velocity',
    description:
      'We pair disciplined engineering with refined visual execution so products feel unmistakable from the first interaction.',
  },
];

export const AboutSection: React.FC = () => {
  const { isMobile, supportsWebGL, dpr } = useDeviceCapabilities();
  const reducedMotion = useReducedMotion();

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute right-0 top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-[#8B5CF6]/12 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* 3D Architectural Glass Object Centerpiece */}
          <ScrollReveal className="lg:col-span-5">
            <div className="glass-panel relative h-[360px] w-full overflow-hidden rounded-3xl sm:h-[420px]">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(139,92,246,0.22),transparent_68%)]" />
              {supportsWebGL && !isMobile ? (
                <ErrorBoundary
                  fallback={
                    <div className="flex h-full items-center justify-center">
                      <div className="h-44 w-44 rotate-45 rounded-3xl border border-[#A78BFA]/30 bg-gradient-to-br from-[#8B5CF6]/25 to-transparent" />
                    </div>
                  }
                >
                  <Suspense
                    fallback={
                      <div className="flex h-full items-center justify-center font-mono text-[11px] uppercase tracking-[0.2em] text-[#64748B]">
                        Loading Sculpture…
                      </div>
                    }
                  >
                    <ArchitecturalPrism reducedMotion={reducedMotion} dpr={dpr} />
                  </Suspense>
                </ErrorBoundary>
              ) : (
                <div className="flex h-full items-center justify-center">
                  <div className="h-44 w-44 rotate-45 rounded-3xl border border-[#A78BFA]/35 bg-gradient-to-br from-[#8B5CF6]/25 via-[#10152B]/60 to-transparent shadow-violet-glow" />
                </div>
              )}

              <div className="pointer-events-none absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#080B18]/70 px-4 py-3 backdrop-blur-md">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A78BFA]">
                  Zizlen Lab
                </span>
                <span className="font-mono text-[10px] text-[#94A3B8]">
                  Independent Studio • Est. Digital Craft
                </span>
              </div>
            </div>
          </ScrollReveal>

          {/* Editorial Mission Copy */}
          <div className="lg:col-span-7">
            <ScrollReveal>
              <SectionHeading
                eyebrow="About the Studio"
                title="Technology with Purpose."
                description="Zizlen Lab exists to design and engineer practical, reliable, and scalable digital products. Instead of shipping disposable templates, we craft cohesive software systems that businesses genuinely depend on every day."
              />

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                Whether building our own suite of vertical SaaS tools or partnering on custom
                platforms, we unite software architecture, modern interfaces, and intelligent
                automation into one calm, focused engineering practice.
              </p>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {pillars.map(({ icon: Icon, title, description }) => (
                  <div
                    key={title}
                    className="rounded-2xl border border-white/[0.07] bg-[#10152B]/40 p-5 backdrop-blur-md"
                  >
                    <Icon className="h-5 w-5 text-[#A78BFA]" />
                    <h3 className="mt-4 font-display text-sm font-semibold text-[#F8FAFC]">
                      {title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">{description}</p>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

