import React from 'react';
import {
  Activity,
  BarChart3,
  BookOpen,
  Bot,
  CheckCircle2,
  FileText,
  Layers,
  Scale,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { MockupVariant } from '../../data/products';

interface ProductMockupProps {
  variant: MockupVariant;
  name: string;
  compact?: boolean;
  previewImage?: string;
  orientation?: 'landscape' | 'portrait';
  galleryImages?: string[];
}

const renderBusinessUI = () => (
  <div className="flex h-full flex-col gap-3 p-4">
    <div className="grid grid-cols-3 gap-2.5">
      {[
        { label: 'Monthly Rev', value: '$84.2k', delta: '+18.4%' },
        { label: 'Active Orders', value: '1,248', delta: '+9.2%' },
        { label: 'Stock Health', value: '96.4%', delta: 'Optimal' },
      ].map((kpi) => (
        <div
          key={kpi.label}
          className="rounded-xl border border-white/[0.08] bg-[#080B18]/70 p-2.5"
        >
          <p className="text-[10px] text-[#94A3B8]">{kpi.label}</p>
          <p className="mt-1 font-display text-sm font-semibold text-[#F8FAFC]">{kpi.value}</p>
          <p className="mt-0.5 font-mono text-[9px] text-[#A78BFA]">{kpi.delta}</p>
        </div>
      ))}
    </div>
    <div className="flex flex-1 flex-col rounded-xl border border-white/[0.08] bg-[#080B18]/65 p-3">
      <div className="mb-3 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#F8FAFC]">
          <BarChart3 className="h-3.5 w-3.5 text-[#A78BFA]" />
          Branch Performance
        </span>
        <span className="font-mono text-[9px] text-[#64748B]">Q4 LIVE</span>
      </div>
      <div className="mt-auto flex h-24 items-end justify-between gap-1.5">
        {[42, 58, 49, 72, 66, 84, 78, 92, 86, 100].map((h, i) => (
          <div key={i} className="relative h-full flex-1 overflow-hidden rounded-t-md bg-white/[0.04]">
            <div
              className="absolute inset-x-0 bottom-0 rounded-t-md bg-gradient-to-t from-[#8B5CF6]/40 to-[#A78BFA]"
              style={{ height: `${h}%` }}
            />
          </div>
        ))}
      </div>
    </div>
  </div>
);

const renderInvoiceUI = () => (
  <div className="flex h-full flex-col gap-3 p-4">
    <div className="flex items-center justify-between rounded-xl border border-[#A78BFA]/20 bg-[#8B5CF6]/10 px-3.5 py-2.5">
      <div className="flex items-center gap-2">
        <FileText className="h-4 w-4 text-[#A78BFA]" />
        <div>
          <p className="text-[11px] font-semibold text-[#F8FAFC]">INV-2026-0418</p>
          <p className="text-[9px] text-[#94A3B8]">Due in 7 days • Multi-currency</p>
        </div>
      </div>
      <span className="rounded-full border border-[#A78BFA]/30 bg-[#10152B] px-2.5 py-0.5 font-mono text-[10px] text-[#A78BFA]">
        $4,850.00
      </span>
    </div>
    <div className="flex-1 space-y-2 rounded-xl border border-white/[0.08] bg-[#080B18]/70 p-3">
      {[
        { item: 'Product Design Sprint', qty: '1 ×', total: '$2,400', status: 'Paid' },
        { item: 'API Architecture Setup', qty: '1 ×', total: '$1,650', status: 'Sent' },
        { item: 'Cloud Hosting & Support', qty: '2 ×', total: '$800', status: 'Draft' },
      ].map((row) => (
        <div
          key={row.item}
          className="flex items-center justify-between rounded-lg border border-white/[0.05] bg-white/[0.02] px-3 py-2 text-[10px]"
        >
          <div>
            <p className="font-medium text-[#F8FAFC]">{row.item}</p>
            <p className="text-[9px] text-[#64748B]">{row.qty} line item</p>
          </div>
          <div className="text-right">
            <p className="font-mono font-medium text-[#F8FAFC]">{row.total}</p>
            <p className="text-[9px] text-[#A78BFA]">{row.status}</p>
          </div>
        </div>
      ))}
      <div className="flex items-center justify-between border-t border-white/[0.07] pt-2 text-[10px]">
        <span className="text-[#94A3B8]">Auto Tax & PDF Engine</span>
        <span className="inline-flex items-center gap-1 text-[#A78BFA]">
          <CheckCircle2 className="h-3 w-3" /> Ready
        </span>
      </div>
    </div>
  </div>
);

const renderPoultryUI = () => (
  <div className="flex h-full flex-col gap-3 p-4">
    <div className="grid grid-cols-2 gap-2.5">
      <div className="rounded-xl border border-white/[0.08] bg-[#080B18]/70 p-2.5">
        <span className="inline-flex items-center gap-1 text-[10px] text-[#94A3B8]">
          <Scale className="h-3 w-3 text-[#A78BFA]" /> Live Weight
        </span>
        <p className="mt-1 font-display text-base font-semibold text-[#F8FAFC]">482.6 kg</p>
        <p className="font-mono text-[9px] text-[#A78BFA]">Batch #B-19</p>
      </div>
      <div className="rounded-xl border border-white/[0.08] bg-[#080B18]/70 p-2.5">
        <span className="inline-flex items-center gap-1 text-[10px] text-[#94A3B8]">
          <TrendingUp className="h-3 w-3 text-[#A78BFA]" /> Dressed Yield
        </span>
        <p className="mt-1 font-display text-base font-semibold text-[#F8FAFC]">74.2%</p>
        <p className="font-mono text-[9px] text-[#94A3B8]">+1.8% vs avg</p>
      </div>
    </div>
    <div className="grid flex-1 grid-cols-2 gap-2 rounded-xl border border-white/[0.08] bg-[#080B18]/65 p-3">
      {[
        { cut: 'Whole Dressed', rate: 'Rate / kg' },
        { cut: 'Curry Cut', rate: '1-Tap POS' },
        { cut: 'Boneless Fillet', rate: 'Premium' },
        { cut: 'Credit Ledger', rate: 'Synced' },
      ].map((tile) => (
        <div
          key={tile.cut}
          className="flex flex-col justify-between rounded-lg border border-white/[0.07] bg-gradient-to-br from-[#10152B] to-[#080B18] p-2.5"
        >
          <span className="text-[10px] font-medium text-[#F8FAFC]">{tile.cut}</span>
          <span className="font-mono text-[9px] text-[#A78BFA]">{tile.rate}</span>
        </div>
      ))}
    </div>
  </div>
);

const renderAIUI = () => (
  <div className="flex h-full flex-col gap-3 p-4">
    <div className="flex items-center justify-between rounded-xl border border-[#A78BFA]/20 bg-[#080B18]/80 px-3 py-2">
      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#F8FAFC]">
        <Bot className="h-3.5 w-3.5 text-[#A78BFA]" />
        Cortex Agent Pipeline
      </span>
      <span className="inline-flex items-center gap-1 font-mono text-[9px] text-[#A78BFA]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#A78BFA]" />
        Streaming
      </span>
    </div>
    <div className="flex-1 space-y-2.5 rounded-xl border border-white/[0.08] bg-[#080B18]/65 p-3">
      <div className="ml-auto max-w-[78%] rounded-xl border border-white/10 bg-[#10152B] px-3 py-2 text-[10px] text-[#F8FAFC]">
        Extract line items, tax totals, and anomalies from uploaded batch PDFs.
      </div>
      <div className="max-w-[88%] rounded-xl border border-[#A78BFA]/25 bg-[#8B5CF6]/10 px-3 py-2 text-[10px] text-[#E2E8F0]">
        <div className="mb-1 flex items-center gap-1 font-mono text-[9px] text-[#A78BFA]">
          <Sparkles className="h-3 w-3" /> Structured JSON Verified
        </div>
        Parsed 14 documents with 99.1% confidence. Flagged 1 duplicate invoice reference for review.
      </div>
      <div className="flex items-center gap-2 pt-1 font-mono text-[9px] text-[#64748B]">
        <span className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5">
          RAG Index
        </span>
        <span className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5">
          Citations
        </span>
        <span className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5">
          Human Review
        </span>
      </div>
    </div>
  </div>
);

const renderLMSUI = () => (
  <div className="flex h-full flex-col gap-3 p-4">
    <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#080B18]/75 p-3">
      <div className="flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#A78BFA]/30 bg-[#8B5CF6]/15">
          <BookOpen className="h-4 w-4 text-[#A78BFA]" />
        </div>
        <div>
          <p className="text-[11px] font-semibold text-[#F8FAFC]">Systems Architecture Track</p>
          <p className="text-[9px] text-[#94A3B8]">Module 4 of 6 • Cohort Live</p>
        </div>
      </div>
      <span className="font-mono text-xs font-semibold text-[#A78BFA]">68%</span>
    </div>
    <div className="flex-1 space-y-2 rounded-xl border border-white/[0.08] bg-[#080B18]/65 p-3">
      {[
        { title: '1. Foundations & Modeling', done: true },
        { title: '2. API Contracts & Security', done: true },
        { title: '3. Async Queues & Caching', done: true },
        { title: '4. Live Assessment Workshop', done: false },
      ].map((lesson) => (
        <div
          key={lesson.title}
          className="flex items-center justify-between rounded-lg border border-white/[0.05] bg-white/[0.02] px-3 py-2 text-[10px]"
        >
          <span className="text-[#E2E8F0]">{lesson.title}</span>
          <span
            className={`font-mono text-[9px] ${
              lesson.done ? 'text-[#A78BFA]' : 'text-[#64748B]'
            }`}
          >
            {lesson.done ? 'Complete' : 'In Progress'}
          </span>
        </div>
      ))}
    </div>
  </div>
);

export const ProductMockup: React.FC<ProductMockupProps> = ({
  variant,
  name,
  compact = false,
  previewImage,
  orientation = 'landscape',
  galleryImages,
}) => {
  const content =
    variant === 'business'
      ? renderBusinessUI()
      : variant === 'invoice'
      ? renderInvoiceUI()
      : variant === 'poultry'
      ? renderPoultryUI()
      : variant === 'ai'
      ? renderAIUI()
      : renderLMSUI();

  if (orientation === 'portrait' && previewImage) {
    const leftImg = galleryImages?.[1] ?? previewImage;
    const centerImg = previewImage;
    const rightImg = galleryImages?.[2] ?? previewImage;

    return (
      <div className={`relative w-full ${compact ? 'h-56' : 'h-72 sm:h-80'}`}>
        <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-[#8B5CF6]/12 blur-2xl" />
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-white/[0.12] bg-gradient-to-br from-[#10152B]/90 via-[#080B18]/90 to-[#1a1335]/80 shadow-[0_24px_60px_rgba(4,6,16,0.65)] backdrop-blur-xl">
          {/* Subtle top badge */}
          <div className="absolute left-3.5 right-3.5 top-3 z-20 flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#080B18]/80 px-2.5 py-0.5 font-mono text-[9px] text-[#94A3B8] backdrop-blur-md">
              <Layers className="h-2.5 w-2.5 text-[#A78BFA]" />
              Mobile App
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[9px] text-emerald-300 backdrop-blur-md">
              <Activity className="h-2.5 w-2.5" />
              Live App
            </span>
          </div>

          {/* 3-Phone Showcase Fan */}
          <div className="relative mt-5 flex items-center justify-center">
            {galleryImages && galleryImages.length >= 2 && (
              <div className="hidden h-52 w-24 -rotate-12 translate-x-5 overflow-hidden rounded-[18px] border border-white/15 bg-[#080B18] p-1 opacity-75 shadow-2xl transition-transform duration-500 sm:block">
                <img
                  src={leftImg}
                  alt={`${name} screen 2`}
                  loading="lazy"
                  className="h-full w-full rounded-[13px] object-cover object-top"
                />
              </div>
            )}

            <div className="relative z-10 h-60 w-28 overflow-hidden rounded-[22px] border-2 border-[#A78BFA]/35 bg-[#080B18] p-1 shadow-[0_20px_50px_rgba(4,6,16,0.9)] sm:h-64 sm:w-[126px]">
              <img
                src={centerImg}
                alt={`${name} main screen`}
                loading="lazy"
                className="h-full w-full rounded-[16px] object-cover object-top"
              />
            </div>

            {galleryImages && galleryImages.length >= 3 && (
              <div className="hidden h-52 w-24 rotate-12 -translate-x-5 overflow-hidden rounded-[18px] border border-white/15 bg-[#080B18] p-1 opacity-75 shadow-2xl transition-transform duration-500 sm:block">
                <img
                  src={rightImg}
                  alt={`${name} screen 3`}
                  loading="lazy"
                  className="h-full w-full rounded-[13px] object-cover object-top"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (orientation === 'landscape' && previewImage) {
    return (
      <div className={`relative flex w-full flex-col items-center justify-center ${compact ? 'h-56' : 'h-72 sm:h-[340px]'}`}>
        {/* Atmospheric backdrop glow */}
        <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-[#8B5CF6]/12 blur-2xl" />

        {/* Subtle Top Metadata Pill */}
        <div className="relative z-20 mb-3 flex w-full max-w-[96%] items-center justify-between px-1">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-[#080B18]/80 px-2.5 py-0.5 font-mono text-[9px] text-[#94A3B8] backdrop-blur-md">
            <Layers className="h-2.5 w-2.5 text-[#A78BFA]" />
            Desktop App · Win / Mac / Linux
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[9px] text-emerald-300 backdrop-blur-md">
            <Activity className="h-2.5 w-2.5" />
            Offline Ready
          </span>
        </div>

        {/* Sleek Laptop Screen Frame */}
        <div className="relative z-10 w-[94%] max-w-[520px]">
          {/* Lid Bezel */}
          <div className="relative rounded-t-2xl border border-white/15 bg-gradient-to-b from-[#1e253e] to-[#0f1428] p-2 pb-2.5 shadow-[0_24px_60px_rgba(4,6,16,0.75)] sm:p-2.5">
            {/* Subtle webcam dot */}
            <div className="mb-1.5 flex items-center justify-center">
              <span className="h-1.5 w-1.5 rounded-full bg-white/15 ring-1 ring-white/10" />
            </div>
            {/* Screen Viewport */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-black/50 bg-[#080B18]">
              <img
                src={previewImage}
                alt={`${name} desktop app screenshot`}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.015]"
              />
              {/* Subtle glass sheen on top-left corner */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-white/[0.04]" />
            </div>
          </div>

          {/* Laptop Hinge & Brushed Metallic Base */}
          <div className="relative mx-[-4.5%] h-3 rounded-b-xl border-x border-b border-white/15 bg-gradient-to-b from-[#2a3352] via-[#1a2138] to-[#0f1428] shadow-[0_14px_30px_rgba(0,0,0,0.65)]">
            {/* Center thumb notch */}
            <div className="mx-auto h-1 w-16 rounded-b-md bg-black/45" />
          </div>

          {/* Ground Contact Shadow */}
          <div className="mx-auto mt-1 h-2 w-[82%] rounded-full bg-black/55 blur-md" />
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full ${compact ? 'h-56' : 'h-72 sm:h-80'}`}>
      {/* Subtle atmospheric glow behind device */}
      <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-[#8B5CF6]/10 blur-2xl" />

      {/* Desktop Glass Frame */}
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#10152B]/80 shadow-[0_24px_60px_rgba(4,6,16,0.65)] backdrop-blur-xl">
        {/* Browser Chrome */}
        <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#080B18]/80 px-3.5 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-[#A78BFA]/70" />
          </div>
          <div className="hidden max-w-[60%] truncate rounded-full border border-white/[0.06] bg-white/[0.03] px-3 py-0.5 font-mono text-[9px] text-[#94A3B8] sm:inline-flex sm:items-center sm:gap-1.5">
            <Layers className="h-2.5 w-2.5 shrink-0 text-[#A78BFA]" />
            <span className="truncate">{name}</span>
          </div>
          <span className="inline-flex items-center gap-1 font-mono text-[9px] text-[#64748B]">
            <Activity className="h-2.5 w-2.5 text-[#A78BFA]" />
            {previewImage ? 'Live App' : 'UI Preview'}
          </span>
        </div>

        {/* Mockup Screen Content or Real Screenshot */}
        <div className="relative flex-1 overflow-hidden">
          {previewImage ? (
            <img
              src={previewImage}
              alt={`${name} screenshot`}
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-500 hover:scale-[1.02]"
            />
          ) : (
            content
          )}
        </div>
      </div>

      {/* Floating Mobile Companion Chip (Desktop/Editorial mode only) */}
      {!compact && !previewImage && (
        <div className="pointer-events-none absolute -bottom-4 -right-3 hidden w-28 flex-col rounded-2xl border border-white/15 bg-[#080B18]/90 p-2.5 shadow-[0_18px_40px_rgba(4,6,16,0.75)] backdrop-blur-xl sm:flex">
          <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-white/15" />
          <div className="h-1.5 w-12 rounded-full bg-[#A78BFA]/70" />
          <div className="mt-1.5 h-1.5 w-16 rounded-full bg-white/10" />
          <div className="mt-2.5 grid grid-cols-2 gap-1.5">
            <div className="h-7 rounded-md border border-[#A78BFA]/25 bg-[#8B5CF6]/15" />
            <div className="h-7 rounded-md border border-white/[0.08] bg-white/[0.04]" />
          </div>
        </div>
      )}
    </div>
  );
};

