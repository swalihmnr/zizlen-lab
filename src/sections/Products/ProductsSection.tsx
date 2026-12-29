import React, { Suspense, lazy, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Clock, Eye, Sparkles } from 'lucide-react';
import { products, Product } from '../../data/products';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { GlassButton } from '../../components/ui/GlassButton';
import { ProductMockup } from '../../components/products/ProductMockup';
import { ProductDetailModal } from '../../components/products/ProductDetailModal';
import { ScrollReveal } from '../../components/animations/ScrollReveal';
import { ErrorBoundary } from '../../components/ui/ErrorBoundary';
import { TiltCard3D } from '../../components/ui/TiltCard3D';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const FloatingDeviceShowcase = lazy(() => import('../../components/3d/FloatingDeviceShowcase'));

type ProductFilter = 'all' | 'completed' | 'upcoming';

const DeviceFallback: React.FC = () => (
  <div className="flex h-full w-full items-center justify-center rounded-2xl border border-white/[0.08] bg-[#10152B]/40">
    <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#94A3B8]">
      Loading 3D Preview…
    </span>
  </div>
);

function getShortLabel(name: string): string {
  if (name.includes('BizInvoice')) return 'BizInvoice';
  if (name.includes('PoultryDesk') || name.includes('Chicken')) return 'PoultryDesk';
  if (name.includes('Business Management')) return 'Business Mgmt';
  if (name.includes('AI-Powered')) return 'AI Apps';
  if (name.includes('Learning')) return 'LMS Platform';
  return name.split('—')[0].trim();
}

export const ProductsSection: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeFilter, setActiveFilter] = useState<ProductFilter>('all');

  const completedProducts = useMemo(
    () => products.filter((p) => p.status === 'Completed'),
    []
  );
  const upcomingProducts = useMemo(
    () => products.filter((p) => p.status !== 'Completed'),
    []
  );

  // Default 3D stage to the first completed product (recognition & priority)
  const [featuredId, setFeaturedId] = useState<string>(
    completedProducts[0]?.id ?? products[0].id
  );

  const { isMobile, supportsWebGL, dpr } = useDeviceCapabilities();
  const reducedMotion = useReducedMotion();

  const featured = useMemo(
    () => products.find((p) => p.id === featuredId) ?? completedProducts[0] ?? products[0],
    [featuredId, completedProducts]
  );

  const filterOptions: { id: ProductFilter; label: string; count: number }[] = [
    { id: 'all', label: 'All Products', count: products.length },
    { id: 'completed', label: 'Completed', count: completedProducts.length },
    { id: 'upcoming', label: 'In Progress', count: upcomingProducts.length },
  ];

  const renderProductCard = (product: Product, displayIndex: number, isCompleted: boolean) => {
    const isReversed = displayIndex % 2 === 1;

    return (
      <article
        key={product.id}
        onMouseEnter={() => setFeaturedId(product.id)}
        className={`glass-panel glass-panel-hover grid items-center gap-8 rounded-3xl p-6 transition-all duration-300 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-10 ${
          isCompleted
            ? 'border-white/[0.12]'
            : 'border-white/[0.06] opacity-90 hover:opacity-100'
        }`}
      >
        {/* Visual Column — interactive 3D tilt + accessible button */}
        <div className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}>
          <TiltCard3D maxTilt={9} scaleOnHover={1.02} className="rounded-2xl">
            <button
              type="button"
              onClick={() => setSelectedProduct(product)}
              aria-label={`Open details for ${product.name}`}
              className="block w-full rounded-2xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-4 focus-visible:ring-offset-[#080B18]"
            >
              <ProductMockup
                variant={product.mockupVariant}
                name={product.name}
                previewImage={product.useRealImage ? product.image : undefined}
                orientation={product.imageOrientation}
                galleryImages={
                  product.useRealImage ? product.screenshots.map((s) => s.src) : undefined
                }
              />
            </button>
          </TiltCard3D>
        </div>

        {/* Copy Column */}
        <div
          className={`flex flex-col justify-center lg:col-span-6 ${
            isReversed ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${
                isCompleted
                  ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300'
                  : 'border-[#A78BFA]/20 bg-[#8B5CF6]/10 text-[#A78BFA]'
              }`}
            >
              {isCompleted ? (
                <CheckCircle2 className="h-3 w-3" />
              ) : (
                <Clock className="h-3 w-3" />
              )}
              {product.status}
            </span>
            <span className="h-1 w-1 rounded-full bg-white/20" />
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#94A3B8]">
              {product.category}
            </span>
          </div>

          <h3 className="mt-4 font-display text-2xl font-semibold leading-tight text-[#F8FAFC] sm:text-3xl">
            {product.name}
          </h3>

          <p className="mt-4 text-sm leading-relaxed text-[#94A3B8] sm:text-[15px]">
            {product.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {product.technologies.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/[0.08] bg-[#080B18]/65 px-3 py-1 font-mono text-[11px] text-[#CBD5E1]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <GlassButton
              variant={isCompleted ? 'primary' : 'secondary'}
              onClick={() => setSelectedProduct(product)}
              icon={<Eye className="h-4 w-4" />}
            >
              {isCompleted ? 'Explore Details' : 'Preview Roadmap'}
            </GlassButton>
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
          </div>
        </div>
      </article>
    );
  };

  return (
    <section id="products" className="relative py-24 sm:py-32">
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute right-0 top-1/4 h-[520px] w-[520px] rounded-full bg-[#8B5CF6]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Product Collection"
              title="Explore Our Products."
              description="Our completed software products are prioritized first, followed by platforms currently in active development."
            />

            {/* Accessible Filter Control (Hick's Law & Progressive Disclosure) */}
            <div
              role="group"
              aria-label="Filter products by status"
              className="inline-flex w-fit flex-wrap items-center gap-1 rounded-full border border-white/[0.08] bg-[#10152B]/60 p-1.5 backdrop-blur-md"
            >
              {filterOptions.map((option) => {
                const isActive = activeFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(option.id)}
                    className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-colors duration-250 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] ${
                      isActive ? 'text-[#F8FAFC]' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="products-filter-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 -z-10 rounded-full border border-[#A78BFA]/35 bg-[#8B5CF6]/25"
                      />
                    )}
                    <span>{option.label}</span>
                    <span
                      className={`font-mono text-[10px] ${
                        isActive ? 'text-[#A78BFA]' : 'text-[#64748B]'
                      }`}
                    >
                      {option.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Interactive 3D Floating Laptop & Smartphone Stage */}
        {!isMobile && supportsWebGL && (
          <ScrollReveal delay={0.1} className="mt-14">
            <div className="glass-panel grid overflow-hidden rounded-3xl lg:grid-cols-12">
              <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#A78BFA]">
                      Interactive 3D Stage
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[9px] ${
                        featured.status === 'Completed'
                          ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300'
                          : 'border-white/10 bg-white/[0.04] text-[#94A3B8]'
                      }`}
                    >
                      {featured.status === 'Completed' ? (
                        <CheckCircle2 className="h-2.5 w-2.5" />
                      ) : (
                        <Clock className="h-2.5 w-2.5" />
                      )}
                      {featured.status}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-[#F8FAFC] sm:text-3xl">
                    {featured.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                    {featured.tagline}
                  </p>
                </div>

                <div className="mt-8">
                  <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#64748B]">
                    Select product to preview
                  </p>
                  {/* Recognition over recall: readable names + status dot */}
                  <div className="flex flex-wrap gap-2">
                    {[...completedProducts, ...upcomingProducts].map((item) => {
                      const isSelected = item.id === featured.id;
                      const isDone = item.status === 'Completed';
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setFeaturedId(item.id)}
                          aria-pressed={isSelected}
                          className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] ${
                            isSelected
                              ? 'border-[#A78BFA]/55 bg-[#8B5CF6]/25 text-[#F8FAFC]'
                              : 'border-white/[0.08] bg-white/[0.03] text-[#94A3B8] hover:border-white/20 hover:text-[#F8FAFC]'
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isDone ? 'bg-emerald-400' : 'bg-[#64748B]'
                            }`}
                          />
                          {getShortLabel(item.name)}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-6 flex items-center gap-3">
                    <GlassButton
                      variant={featured.status === 'Completed' ? 'primary' : 'secondary'}
                      size="sm"
                      onClick={() => setSelectedProduct(featured)}
                      icon={<Eye className="h-3.5 w-3.5" />}
                    >
                      {featured.status === 'Completed' ? 'Explore Details' : 'Preview Roadmap'}
                    </GlassButton>
                    {featured.demoUrl && (
                      <GlassButton
                        href={featured.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        variant="secondary"
                        size="sm"
                        icon={<ArrowUpRight className="h-3.5 w-3.5" />}
                      >
                        Live Demo
                      </GlassButton>
                    )}
                  </div>
                </div>
              </div>

              <div className="relative h-[360px] bg-gradient-to-br from-[#10152B]/60 via-[#080B18]/40 to-[#1e1b4b]/30 lg:col-span-7 lg:h-[420px]">
                <ErrorBoundary fallback={<DeviceFallback />}>
                  <Suspense fallback={<DeviceFallback />}>
                    <FloatingDeviceShowcase
                      title={getShortLabel(featured.name)}
                      subtitle={featured.category}
                      reducedMotion={reducedMotion}
                      dpr={dpr}
                    />
                  </Suspense>
                </ErrorBoundary>
              </div>
            </div>
          </ScrollReveal>
        )}

        {/* Grouped Editorial Product Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={reducedMotion ? undefined : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-20 space-y-20"
          >
            {/* Completed Group — Shown First for Maximum Clarity & Trust */}
            {(activeFilter === 'all' || activeFilter === 'completed') && (
              <div>
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/10 text-emerald-300">
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#F8FAFC]">
                        Completed Products
                      </h3>
                      <p className="text-xs text-[#94A3B8]">
                        Built, tested, and ready for deployment or walkthrough.
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-emerald-300">
                    {completedProducts.length} Ready
                  </span>
                </div>

                <div className="space-y-12 sm:space-y-14">
                  {completedProducts.map((product, idx) =>
                    renderProductCard(product, idx, true)
                  )}
                </div>
              </div>
            )}

            {/* Upcoming / In Progress Group */}
            {(activeFilter === 'all' || activeFilter === 'upcoming') && (
              <div>
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#A78BFA]/25 bg-[#8B5CF6]/10 text-[#A78BFA]">
                      <Sparkles className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#F8FAFC]">
                        In Development &amp; Concepts
                      </h3>
                      <p className="text-xs text-[#94A3B8]">
                        Upcoming studio builds currently being engineered and validated.
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A78BFA]">
                    {upcomingProducts.length} Upcoming
                  </span>
                </div>

                <div className="space-y-12 sm:space-y-14">
                  {upcomingProducts.map((product, idx) =>
                    renderProductCard(product, idx, false)
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </section>
  );
};
