/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#080B18',
        midnight: '#10152B',
        violet: {
          core: '#8B5CF6',
          lavender: '#A78BFA',
          deep: '#4C1D95',
        },
        ink: {
          primary: '#F8FAFC',
          secondary: '#94A3B8',
          muted: '#64748B',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      backgroundImage: {
        'radial-violet': 'radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.16), transparent 65%)',
        'glass-gradient': 'linear-gradient(135deg, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%)',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(4, 6, 16, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.09)',
        'glass-hover': '0 16px 48px rgba(139, 92, 246, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.16)',
        'violet-glow': '0 0 60px rgba(139, 92, 246, 0.25)',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
    },
  },
  plugins: [],
};

