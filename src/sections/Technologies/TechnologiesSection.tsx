import React, { Suspense, lazy } from 'react';
import { technologies } from '../../data/technologies';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { ScrollReveal } from '../../components/animations/ScrollReveal';
import { ErrorBoundary } from '../../components/ui/ErrorBoundary';
import { TiltCard3D } from '../../components/ui/TiltCard3D';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const MiniAccentScene = lazy(() => import('../../components/3d/MiniAccentScene'));

export const TechnologiesSection: React.FC = () => {
  const { isMobile, supportsWebGL, dpr } = useDeviceCapabilities();
  const reducedMotion = useReducedMotion();

  return (
    <section id="technologies" className="relative py-24 sm:py-32">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <ScrollReveal>
          <div className="flex flex-col items-center">
            {supportsWebGL && !isMobile && (
              <div className="mb-4 h-28 w-48">
                <ErrorBoundary fallback={null}>
                  <Suspense fallback={null}>
                    <MiniAccentScene variant="lattice" reducedMotion={reducedMotion} dpr={dpr} />
                  </Suspense>
                </ErrorBoundary>
              </div>
            )}
            <SectionHeading
              align="center"
              eyebrow="Engineering Foundation"
              title="Built with Modern Technology."
              description="A carefully chosen stack balancing speed, type safety, resilient databases, real-time 3D rendering, and grounded AI integration."
            />
          </div>
        </ScrollReveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {technologies.map((tech, index) => (
            <ScrollReveal key={tech.id} delay={index * 0.04}>
              <TiltCard3D maxTilt={6} className="h-full rounded-2xl">
                <div className="glass-panel glass-panel-hover group flex h-full items-start gap-4 rounded-2xl p-6">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#A78BFA]/20 bg-[#080B18]/80 font-mono text-xs font-semibold tracking-wider text-[#A78BFA] transition-colors group-hover:border-[#A78BFA]/50 group-hover:bg-[#8B5CF6]/15 group-hover:text-[#F8FAFC]">
                    {tech.shortCode}
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                        {tech.name}
                      </h3>
                      <span className="rounded-full border border-white/[0.06] bg-white/[0.03] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#64748B]">
                        {tech.category}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{tech.role}</p>
                  </div>
                </div>
              </TiltCard3D>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

