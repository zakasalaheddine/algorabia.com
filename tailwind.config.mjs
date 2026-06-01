/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,ts,tsx,md,mdx}'],
  theme: {
    extend: {
      colors: {
        // Warm near-black base
        ink: {
          DEFAULT: '#0B0A09',
          900: '#0B0A09',
          800: '#100E0C',
          700: '#16130F',
          600: '#1E1A15',
        },
        // Card / panel surfaces
        surface: '#131008',
        line: 'rgba(244, 162, 60, 0.14)',
        // Warm off-white text
        bone: {
          DEFAULT: '#F4EEE3',
          muted: '#A89E8E',
          faint: '#6E665A',
        },
        // Single amber/gold accent
        amber: {
          DEFAULT: '#F4A23C',
          400: '#F8B863',
          500: '#F4A23C',
          600: '#E0852A',
          glow: 'rgba(244, 162, 60, 0.55)',
        },
        ember: '#E5532B', // used only in atmospheric gradient glows
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Hanken Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        eyebrow: '0.28em',
      },
      maxWidth: {
        wrap: '76rem',
      },
      borderRadius: {
        xl2: '1.4rem',
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(244,162,60,0.14), 0 24px 60px -28px rgba(244,162,60,0.45)',
        card: '0 1px 0 rgba(255,255,255,0.03) inset, 0 30px 60px -40px rgba(0,0,0,0.9)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'glow-drift': {
          '0%, 100%': { transform: 'translate(-2%, -2%) scale(1)' },
          '50%': { transform: 'translate(3%, 4%) scale(1.08)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'glow-drift': 'glow-drift 18s ease-in-out infinite',
        marquee: 'marquee 32s linear infinite',
      },
    },
  },
  plugins: [],
};
