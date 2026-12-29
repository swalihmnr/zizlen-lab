import React from 'react';
import { motion } from 'framer-motion';

interface GlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  href?: string;
  target?: string;
  rel?: string;
}

const sizeClasses = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-sm',
};

const variantClasses = {
  primary:
    'bg-[#8B5CF6] text-[#F8FAFC] border border-[#A78BFA]/40 shadow-[0_8px_30px_rgba(139,92,246,0.35)] hover:bg-[#7C3AED] hover:border-[#A78BFA]/70',
  secondary:
    'bg-[#10152B]/60 text-[#F8FAFC] border border-white/12 backdrop-blur-md shadow-glass hover:bg-[#10152B]/85 hover:border-[#A78BFA]/40',
  ghost:
    'bg-transparent text-[#94A3B8] border border-transparent hover:text-[#F8FAFC] hover:bg-white/5',
};

export const GlassButton: React.FC<GlassButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'right',
  href,
  target,
  rel,
  className = '',
  ...props
}) => {
  const classes = `group relative inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-wide transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A78BFA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#080B18] disabled:opacity-50 disabled:cursor-not-allowed ${sizeClasses[size]} ${variantClasses[variant]} ${className}`;

  const content = (
    <>
      {icon && iconPosition === 'left' && (
        <span className="transition-transform duration-300 group-hover:-translate-x-0.5">
          {icon}
        </span>
      )}
      <span>{children}</span>
      {icon && iconPosition === 'right' && (
        <span className="transition-transform duration-300 group-hover:translate-x-0.5">
          {icon}
        </span>
      )}
    </>
  );

  if (href) {
    return (
      <motion.a
        whileTap={{ scale: 0.97 }}
        href={href}
        target={target}
        rel={rel}
        className={classes}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      className={classes}
      type={props.type ?? 'button'}
      disabled={props.disabled}
      onClick={props.onClick}
      aria-label={props['aria-label']}
    >
      {content}
    </motion.button>
  );
};

