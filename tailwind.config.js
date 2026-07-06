/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        // Core brand
        primary: {
          50: '#eef1ff',
          100: '#e0e4ff',
          200: '#c5cbff',
          300: '#a0a8ff',
          400: '#7c7ffb',
          500: '#6366f1', // indigo core
          600: '#4f46e5',
          700: '#4338ca',
          800: '#372f9e',
          900: '#2d2a7a',
        },
        violet: {
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
        },
        income: {
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
        },
        expense: {
          400: '#fb7185',
          500: '#f43f5e',
          600: '#e11d48',
        },
        warn: {
          400: '#fbbf24',
          500: '#f59e0b',
          600: '#d97706',
        },
        // Surfaces
        ink: {
          950: '#05060d',
          900: '#0b0f1a',
          800: '#111627',
          700: '#171d33',
          600: '#202742',
        },
        mist: {
          50: '#f8fafc',
          100: '#f1f4f9',
          200: '#e6eaf2',
        },
      },
      backgroundImage: {
        'aurora-dark': 'radial-gradient(60% 50% at 15% 10%, rgba(99,102,241,0.25) 0%, rgba(99,102,241,0) 60%), radial-gradient(50% 40% at 90% 20%, rgba(139,92,246,0.20) 0%, rgba(139,92,246,0) 60%), radial-gradient(50% 40% at 50% 100%, rgba(16,185,129,0.12) 0%, rgba(16,185,129,0) 60%)',
        'aurora-light': 'radial-gradient(60% 50% at 15% 10%, rgba(99,102,241,0.12) 0%, rgba(99,102,241,0) 60%), radial-gradient(50% 40% at 90% 20%, rgba(139,92,246,0.10) 0%, rgba(139,92,246,0) 60%), radial-gradient(50% 40% at 50% 100%, rgba(16,185,129,0.08) 0%, rgba(16,185,129,0) 60%)',
        'card-sheen': 'linear-gradient(135deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 40%)',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(11, 15, 26, 0.24)',
        'glass-lg': '0 20px 60px -10px rgba(11, 15, 26, 0.35)',
        'glow-primary': '0 0 0 1px rgba(99,102,241,0.4), 0 8px 30px -6px rgba(99,102,241,0.55)',
        'glow-income': '0 8px 30px -6px rgba(16,185,129,0.45)',
        'glow-expense': '0 8px 30px -6px rgba(244,63,94,0.45)',
      },
      borderRadius: {
        xl2: '1.25rem',
        xl3: '1.75rem',
      },
      keyframes: {
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-500px 0' },
          '100%': { backgroundPosition: '500px 0' },
        },
        ripple: {
          '0%': { transform: 'scale(0)', opacity: 0.45 },
          '100%': { transform: 'scale(2.2)', opacity: 0 },
        },
      },
      animation: {
        'float-slow': 'float-slow 6s ease-in-out infinite',
        shimmer: 'shimmer 1.8s infinite linear',
        ripple: 'ripple 0.6s linear',
      },
    },
  },
  plugins: [],
};
