import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, FolderOpen, Layers, Sparkles, X } from 'lucide-react';
import { Product } from '../../data/products';
import { ProductMockup } from './ProductMockup';
import { GlassButton } from '../ui/GlassButton';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({ product, onClose }) => {
  const [activeShotIndex, setActiveShotIndex] = useState(0);

  useEffect(() => {
    setActiveShotIndex(0);
  }, [product?.id]);
  useEffect(() => {
    if (!product) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#080B18]/80 p-4 backdrop-blur-xl sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl p-6 sm:p-8 lg:p-10"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="sticky top-0 z-10 float-right flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#080B18]/80 text-[#94A3B8] backdrop-blur-md transition hover:border-[#A78BFA]/45 hover:text-[#F8FAFC]"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Header */}
            <div className="pr-12">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="glass-pill rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A78BFA]">
                  {product.category}
                </span>
                <span
                  className={`rounded-full border px-3 py-1 font-mono text-[10px] ${
                    product.status === 'Completed'
                      ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300'
                      : 'border-white/10 bg-white/[0.04] text-[#94A3B8]'
                  }`}
                >
                  {product.status}
                </span>
                <span className="font-mono text-[10px] text-[#64748B]">{product.year}</span>
              </div>

              <h3
                id="product-modal-title"
                className="mt-4 font-display text-2xl font-semibold text-[#F8FAFC] sm:text-4xl"
              >
                {product.name}
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                {product.tagline}
              </p>
            </div>

            {/* Hero Preview */}
            <div className="mt-8">
              {product.useRealImage && product.imageOrientation === 'portrait' ? (
                <div className="flex flex-col items-center justify-center rounded-3xl border border-white/[0.1] bg-gradient-to-br from-[#10152B]/85 via-[#080B18]/85 to-[#1a1335]/75 p-6 sm:p-8">
                  <div className="flex flex-col items-center gap-6 md:flex-row md:gap-10">
                    <div className="h-[420px] w-[205px] shrink-0 overflow-hidden rounded-[30px] border-2 border-[#A78BFA]/40 bg-[#080B18] p-1.5 shadow-[0_24px_70px_rgba(4,6,16,0.9)]">
                      <img
                        src={product.screenshots[activeShotIndex]?.src ?? product.image}
                        alt={product.screenshots[activeShotIndex]?.title ?? product.name}
                        className="h-full w-full rounded-[22px] object-cover object-top"
                      />
                    </div>
                    <div className="max-w-sm text-center md:text-left">
                      <span className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A78BFA]">
                        Screen 0{activeShotIndex + 1} / 0{product.screenshots.length}
                      </span>
                      <h4 className="mt-3 font-display text-2xl font-semibold text-[#F8FAFC]">
                        {product.screenshots[activeShotIndex]?.title}
                      </h4>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                        {product.screenshots[activeShotIndex]?.caption}
                      </p>
                      <div className="mt-5 flex flex-wrap justify-center gap-2 md:justify-start">
                        {product.screenshots.map((shot, idx) => (
                          <button
                            key={shot.title}
                            type="button"
                            onClick={() => setActiveShotIndex(idx)}
                            aria-pressed={idx === activeShotIndex}
                            className={`rounded-full border px-3 py-1 text-[11px] font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] ${
                              idx === activeShotIndex
                                ? 'border-[#A78BFA]/55 bg-[#8B5CF6]/25 text-[#F8FAFC]'
                                : 'border-white/[0.08] bg-[#080B18]/60 text-[#94A3B8] hover:border-white/20 hover:text-[#F8FAFC]'
                            }`}
                          >
                            {shot.title}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <ProductMockup
                    variant={product.mockupVariant}
                    name={
                      product.useRealImage && product.screenshots[activeShotIndex]
                        ? `${product.name.split('—')[0].trim()} — ${product.screenshots[activeShotIndex].title}`
                        : product.name
                    }
                    previewImage={
                      product.useRealImage
                        ? product.screenshots[activeShotIndex]?.src ?? product.image
                        : undefined
                    }
                  />
                  {/* Interactive Screenshot Switcher for Landscape Screenshots */}
                  {product.useRealImage && product.screenshots.length > 1 && (
                    <div className="mt-6">
                      <div className="flex flex-wrap gap-2">
                        {product.screenshots.map((shot, idx) => (
                          <button
                            key={shot.title}
                            type="button"
                            onClick={() => setActiveShotIndex(idx)}
                            aria-pressed={idx === activeShotIndex}
                            className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] ${
                              idx === activeShotIndex
                                ? 'border-[#A78BFA]/55 bg-[#8B5CF6]/25 text-[#F8FAFC]'
                                : 'border-white/[0.08] bg-[#080B18]/60 text-[#94A3B8] hover:border-white/20 hover:text-[#F8FAFC]'
                            }`}
                          >
                            {shot.title}
                          </button>
                        ))}
                      </div>
                      {product.screenshots[activeShotIndex] && (
                        <p className="mt-2.5 text-xs text-[#94A3B8]">
                          {product.screenshots[activeShotIndex].caption}
                        </p>
                      )}
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Metrics Row */}
            <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-4">
              {product.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-white/[0.08] bg-[#080B18]/65 p-4"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#64748B]">
                    {metric.label}
                  </p>
                  <p className="mt-1.5 font-display text-lg font-semibold text-[#F8FAFC] sm:text-2xl">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Overview + Features */}
            <div className="mt-8 grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A78BFA]">
                  Overview
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-[15px]">
                  {product.longDescription}
                </p>

                <h4 className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A78BFA]">
                  What You Get
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {product.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-white/10 bg-[#10152B]/70 px-3 py-1 font-mono text-xs text-[#E2E8F0]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-6">
                <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#A78BFA]">
                  Key Capabilities
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {product.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-[#080B18]/50 px-3.5 py-2.5 text-sm text-[#CBD5E1]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A78BFA]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Architecture / Stack Breakdown */}
            {product.highlights && product.highlights.length > 0 && (
              <div className="mt-8">
                <h4 className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A78BFA]">
                  <Layers className="h-3.5 w-3.5" />
                  How to Use It in Your Business
                </h4>
                <div className="grid gap-3 sm:grid-cols-2">
                  {product.highlights.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-2xl border border-white/[0.08] bg-[#080B18]/60 p-4"
                    >
                      <p className="font-display text-sm font-semibold text-[#F8FAFC]">
                        {item.label}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Screenshots / Asset Slots */}
            <div className="mt-8">
              <div className="mb-3 flex items-center justify-between">
                <h4 className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A78BFA]">
                  <FolderOpen className="h-3.5 w-3.5" />
                  {product.useRealImage ? 'Screen Gallery' : 'Product Views'}
                </h4>
                <span className="font-mono text-[10px] text-[#64748B]">
                  {product.useRealImage
                    ? 'Click any screen to preview above'
                    : 'Ready for custom screenshots & Flow video'}
                </span>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {product.screenshots.map((shot, idx) =>
                  product.useRealImage ? (
                    <button
                      key={shot.title}
                      type="button"
                      onClick={() => setActiveShotIndex(idx)}
                      className={`group overflow-hidden rounded-2xl border bg-[#080B18]/70 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] ${
                        idx === activeShotIndex
                          ? 'border-[#A78BFA]/55 shadow-glass'
                          : 'border-white/[0.08] hover:border-white/25'
                      }`}
                    >
                      <div
                        className={`w-full overflow-hidden border-b border-white/[0.06] bg-[#10152B] ${
                          product.imageOrientation === 'portrait' ? 'aspect-[9/16]' : 'aspect-video'
                        }`}
                      >
                        <img
                          src={shot.src}
                          alt={shot.title}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-3.5">
                        <p className="font-display text-xs font-semibold text-[#F8FAFC]">
                          {shot.title}
                        </p>
                        <p className="mt-1 line-clamp-2 text-[11px] text-[#94A3B8]">
                          {shot.caption}
                        </p>
                      </div>
                    </button>
                  ) : (
                    <div
                      key={shot.title}
                      className="rounded-2xl border border-white/[0.08] bg-[#080B18]/60 p-4"
                    >
                      <p className="font-display text-sm font-semibold text-[#F8FAFC]">
                        {shot.title}
                      </p>
                      <p className="mt-1 text-xs text-[#94A3B8]">{shot.caption}</p>
                      <p className="mt-3 truncate font-mono text-[10px] text-[#64748B]">
                        {shot.src}
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-6">
              <div className="inline-flex items-center gap-2 text-xs text-[#94A3B8]">
                <Sparkles className="h-4 w-4 text-[#A78BFA]" />
                {product.demoUrl
                  ? 'Interactive demo available.'
                  : 'Private preview available on request.'}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {product.demoUrl && (
                  <GlassButton
                    href={product.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    variant="secondary"
                    icon={<ArrowUpRight className="h-4 w-4" />}
                  >
                    Live Demo
                  </GlassButton>
                )}
                <GlassButton
                  href="#contact"
                  variant="primary"
                  onClick={onClose}
                  icon={<ArrowUpRight className="h-4 w-4" />}
                >
                  Request Walkthrough
                </GlassButton>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

