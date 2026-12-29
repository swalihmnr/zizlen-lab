import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}) => {
  const alignment = align === 'center' ? 'text-center items-center mx-auto' : 'text-left items-start';

  return (
    <div className={`flex flex-col max-w-3xl ${alignment} ${className}`}>
      {eyebrow && (
        <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#A78BFA]/20 bg-[#10152B]/60 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A78BFA] backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]" />
          {eyebrow}
        </span>
      )}
      <h2 className="reveal-heading font-display text-3xl font-semibold leading-[1.08] tracking-tight text-[#F8FAFC] sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="reveal-text mt-5 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
};

