import React from 'react';

interface BrandLogoProps {
  className?: string;
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ className = '', compact = false }) => {
  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-[#10152B]/80 shadow-glass">
        <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#A78BFA]/25 to-[#8B5CF6]/5" />
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="relative z-10"
        >
          <path
            d="M5 7H19L8.5 17H19"
            stroke="url(#zizlen-mark)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="18.5" cy="7" r="1.5" fill="#A78BFA" />
          <circle cx="5.5" cy="17" r="1.5" fill="#8B5CF6" />
          <defs>
            <linearGradient id="zizlen-mark" x1="5" y1="7" x2="19" y2="17" gradientUnits="userSpaceOnUse">
              <stop stopColor="#F8FAFC" />
              <stop offset="0.55" stopColor="#A78BFA" />
              <stop offset="1" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[15px] font-semibold tracking-tight text-[#F8FAFC]">
            zizlen
            <span className="text-[#A78BFA]">.lab</span>
          </span>
          <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.22em] text-[#94A3B8]">
            Software Studio
          </span>
        </span>
      )}
    </span>
  );
};

