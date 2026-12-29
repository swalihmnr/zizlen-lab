import React, { Suspense, lazy } from 'react';
import { Github, Linkedin, Mail, Twitter, ArrowUp } from 'lucide-react';
import { BrandLogo } from '../ui/BrandLogo';
import { ErrorBoundary } from '../ui/ErrorBoundary';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const MiniAccentScene = lazy(() => import('../3d/MiniAccentScene'));

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Products', href: '#products' },
  { label: 'Services', href: '#services' },
  { label: 'Technologies', href: '#technologies' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const Footer: React.FC = () => {
  const { isMobile, supportsWebGL, dpr } = useDeviceCapabilities();
  const reducedMotion = useReducedMotion();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/[0.07] bg-[#080B18]">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          <div className="flex items-start gap-4 md:col-span-5">
            {supportsWebGL && !isMobile && (
              <div className="hidden h-20 w-20 shrink-0 sm:block">
                <ErrorBoundary fallback={null}>
                  <Suspense fallback={null}>
                    <MiniAccentScene variant="gem" reducedMotion={reducedMotion} dpr={dpr} />
                  </Suspense>
                </ErrorBoundary>
              </div>
            )}
            <div>
              <BrandLogo />
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#94A3B8]">
                An independent software studio building refined SaaS platforms, intelligent
                applications, and reliable business systems.
              </p>
            </div>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#94A3B8]">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-[#94A3B8] transition-colors hover:text-[#F8FAFC]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 md:text-right">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#94A3B8]">
              Connect
            </h3>
            <div className="mt-4 flex items-center gap-2.5 md:justify-end">
              {[
                { icon: Github, label: 'GitHub', href: '#contact' },
                { icon: Linkedin, label: 'LinkedIn', href: '#contact' },
                { icon: Twitter, label: 'X / Twitter', href: '#contact' },
                { icon: Mail, label: 'Email', href: 'mailto:swalimohd048@gmail.com' },
              ].map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-[#10152B]/60 text-[#94A3B8] transition hover:border-[#A78BFA]/40 hover:text-[#F8FAFC]"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-[#64748B]">
            © {new Date().getFullYear()} Zizlen Lab. Engineered with purpose.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#10152B]/50 px-3.5 py-1.5 text-xs text-[#94A3B8] transition hover:border-[#A78BFA]/40 hover:text-[#F8FAFC]"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

