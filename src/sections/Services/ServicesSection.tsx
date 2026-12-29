import React, { Suspense, lazy, useState } from 'react';
import {
  Cpu,
  Database,
  Globe,
  Layers,
  Sparkles,
  Webhook,
  Workflow,
  ArrowUpRight,
} from 'lucide-react';
import { Service, services } from '../../data/services';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { ScrollReveal } from '../../components/animations/ScrollReveal';
import { ErrorBoundary } from '../../components/ui/ErrorBoundary';
import { TiltCard3D } from '../../components/ui/TiltCard3D';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const ServiceOrb = lazy(() => import('../../components/3d/ServiceOrb'));

const iconMap: Record<Service['icon'], React.FC<{ className?: string }>> = {
  layers: Layers,
  cpu: Cpu,
  globe: Globe,
  sparkles: Sparkles,
  database: Database,
  webhook: Webhook,
  workflow: Workflow,
};

export const ServicesSection: React.FC = () => {
  const [activeService, setActiveService] = useState<Service>(services[0]);
  const { isMobile, supportsWebGL, dpr } = useDeviceCapabilities();
  const reducedMotion = useReducedMotion();

  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute left-0 top-1/3 h-[440px] w-[440px] rounded-full bg-[#6366F1]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Sticky Left Showcase with Interactive 3D Glass Sculpture */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <ScrollReveal>
              <SectionHeading
                eyebrow="Studio Capabilities"
                title="Turning Ideas Into Software."
                description="From architectural blueprints to shipped production products, we partner with founders and businesses to build software that endures."
              />

              <div className="glass-panel relative mt-8 overflow-hidden rounded-3xl p-6">
                <div className="relative h-56 w-full sm:h-64">
                  {supportsWebGL && !isMobile ? (
                    <ErrorBoundary
                      fallback={
                        <div className="flex h-full items-center justify-center">
                          <div className="h-32 w-32 rounded-full bg-[#8B5CF6]/25 blur-xl" />
                        </div>
                      }
                    >
                      <Suspense
                        fallback={
                          <div className="flex h-full items-center justify-center font-mono text-[11px] uppercase tracking-[0.2em] text-[#64748B]">
                            Loading Object…
                          </div>
                        }
                      >
                        <ServiceOrb
                          accentColor={activeService.accent}
                          reducedMotion={reducedMotion}
                          dpr={dpr}
                        />
                      </Suspense>
                    </ErrorBoundary>
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <div className="relative flex h-36 w-36 items-center justify-center rounded-full border border-[#A78BFA]/30 bg-gradient-to-br from-[#8B5CF6]/25 to-transparent shadow-violet-glow">
                        <Sparkles className="h-10 w-10 text-[#A78BFA]" />
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-4 border-t border-white/[0.08] pt-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A78BFA]">
                      Focus {activeService.shortTag}
                    </span>
                    <a
                      href="#contact"
                      className="inline-flex items-center gap-1 text-xs text-[#94A3B8] transition hover:text-[#F8FAFC]"
                    >
                      Discuss
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#A78BFA]" />
                    </a>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-[#F8FAFC]">
                    {activeService.title}
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {activeService.deliverables.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-white/[0.08] bg-[#080B18]/65 px-2.5 py-1 font-mono text-[10px] text-[#CBD5E1]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Services Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon];
              const isActive = activeService.id === service.id;

              return (
                <ScrollReveal key={service.id} delay={index * 0.04} className={index === 6 ? 'sm:col-span-2' : ''}>
                  <TiltCard3D maxTilt={7} className="h-full rounded-2xl">
                    <button
                      type="button"
                      onMouseEnter={() => setActiveService(service)}
                      onClick={() => setActiveService(service)}
                      className={`glass-panel glass-panel-hover flex h-full w-full flex-col rounded-2xl p-6 text-left transition-all duration-300 ${
                        isActive ? 'border-[#A78BFA]/45 bg-[#10152B]/75' : ''
                      }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span
                          className={`flex h-11 w-11 items-center justify-center rounded-xl border transition ${
                            isActive
                              ? 'border-[#A78BFA]/45 bg-[#8B5CF6]/20 text-[#F8FAFC]'
                              : 'border-white/[0.08] bg-[#080B18]/70 text-[#A78BFA]'
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="font-mono text-xs text-[#64748B]">{service.shortTag}</span>
                      </div>

                      <h3 className="mt-5 font-display text-lg font-semibold text-[#F8FAFC]">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                        {service.description}
                      </p>
                    </button>
                  </TiltCard3D>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

