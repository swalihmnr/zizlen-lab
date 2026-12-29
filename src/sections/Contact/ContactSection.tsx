import React, { Suspense, lazy, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  Send,
  Twitter,
} from 'lucide-react';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { GlassButton } from '../../components/ui/GlassButton';
import { ScrollReveal } from '../../components/animations/ScrollReveal';
import { ErrorBoundary } from '../../components/ui/ErrorBoundary';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const MiniAccentScene = lazy(() => import('../../components/3d/MiniAccentScene'));

export const ContactSection: React.FC = () => {
  const { isMobile, supportsWebGL, dpr } = useDeviceCapabilities();
  const reducedMotion = useReducedMotion();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'SaaS Product',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8B5CF6]/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5">
            <ScrollReveal>
              <SectionHeading
                eyebrow="Start a Conversation"
                title="Let's Build Something Great."
                description="Have a product idea, need custom business software, or exploring AI integration? Reach out and let's discuss how we can engineer it cleanly."
              />

              <div className="mt-10 space-y-3">
                {supportsWebGL && !isMobile && (
                  <div className="glass-panel flex items-center gap-4 overflow-hidden rounded-2xl p-4">
                    <div className="h-24 w-24 shrink-0">
                      <ErrorBoundary fallback={null}>
                        <Suspense fallback={null}>
                          <MiniAccentScene
                            variant="beacon"
                            reducedMotion={reducedMotion}
                            dpr={dpr}
                          />
                        </Suspense>
                      </ErrorBoundary>
                    </div>
                    <div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        Open for Projects
                      </span>
                      <p className="mt-1.5 text-sm font-medium text-[#F8FAFC]">
                        Available for custom software &amp; product builds.
                      </p>
                      <p className="mt-1 text-xs text-[#94A3B8]">
                        Usually responds within 24 hours.
                      </p>
                    </div>
                  </div>
                )}

                <a
                  href="mailto:swalimohd048@gmail.com"
                  className="glass-panel glass-panel-hover flex items-center justify-between rounded-2xl p-5"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#A78BFA]/25 bg-[#8B5CF6]/15 text-[#A78BFA]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#64748B]">
                        Email
                      </p>
                      <p className="text-sm font-medium text-[#F8FAFC]">swalimohd048@gmail.com</p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#94A3B8]" />
                </a>

                <div className="grid grid-cols-3 gap-3 pt-2">
                  {[
                    { icon: Github, label: 'GitHub', href: '#contact' },
                    { icon: Linkedin, label: 'LinkedIn', href: '#contact' },
                    { icon: Twitter, label: 'Social', href: '#contact' },
                  ].map(({ icon: Icon, label, href }) => (
                    <a
                      key={label}
                      href={href}
                      className="glass-panel glass-panel-hover flex flex-col items-center justify-center gap-2 rounded-2xl py-4 text-[#94A3B8] hover:text-[#F8FAFC]"
                    >
                      <Icon className="h-4 w-4 text-[#A78BFA]" />
                      <span className="font-mono text-[10px] uppercase tracking-[0.14em]">
                        {label}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Form Column */}
          <ScrollReveal delay={0.1} className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 lg:p-10">
              {submitted ? (
                <div className="flex flex-col items-center py-12 text-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#A78BFA]/35 bg-[#8B5CF6]/20 text-[#A78BFA]">
                    <CheckCircle2 className="h-7 w-7" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-[#F8FAFC]">
                    Message received.
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-[#94A3B8]">
                    Thank you, {formData.name}. Your inquiry has been noted in this frontend preview.
                    Connect your preferred email API or backend endpoint to receive live submissions.
                  </p>
                  <GlassButton
                    variant="secondary"
                    className="mt-7"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        email: '',
                        projectType: 'SaaS Product',
                        message: '',
                      });
                    }}
                  >
                    Send Another Message
                  </GlassButton>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#94A3B8]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Alex Morgan"
                        className="glass-input w-full rounded-xl px-4 py-3 text-sm placeholder:text-[#64748B]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#94A3B8]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@company.com"
                        className="glass-input w-full rounded-xl px-4 py-3 text-sm placeholder:text-[#64748B]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#94A3B8]"
                    >
                      Project Focus
                    </label>
                    <select
                      id="contact-type"
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="glass-input w-full rounded-xl px-4 py-3 text-sm"
                    >
                      <option value="SaaS Product" className="bg-[#080B18]">
                        SaaS Development
                      </option>
                      <option value="Custom Software" className="bg-[#080B18]">
                        Custom Software Development
                      </option>
                      <option value="Web Application" className="bg-[#080B18]">
                        Web Application Development
                      </option>
                      <option value="AI Integration" className="bg-[#080B18]">
                        AI / LLM Integration
                      </option>
                      <option value="Product Inquiry" className="bg-[#080B18]">
                        Existing Product Walkthrough
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#94A3B8]"
                    >
                      Project Details
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us about what you're building, your timeline, or the product you'd like to explore..."
                      className="glass-input w-full resize-none rounded-xl px-4 py-3 text-sm placeholder:text-[#64748B]"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <span className="font-mono text-[10px] text-[#64748B]">
                      Placeholder links — update with your real channels.
                    </span>
                    <GlassButton
                      type="submit"
                      variant="primary"
                      size="lg"
                      icon={<Send className="h-4 w-4" />}
                    >
                      Send Message
                    </GlassButton>
                  </div>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

