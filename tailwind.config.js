/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Theme-aware tokens (values live in src/index.css as CSS variables)
        black: 'rgb(var(--c-bg) / <alpha-value>)',
        cream: 'rgb(var(--c-ink) / <alpha-value>)',
        darkBrown: 'rgb(var(--c-surface) / <alpha-value>)',
        mediumBrown: 'rgb(var(--c-surface-2) / <alpha-value>)',
        accent: 'rgb(var(--c-accent) / <alpha-value>)',
        accent2: 'rgb(var(--c-accent-2) / <alpha-value>)',
        accent3: 'rgb(var(--c-accent-3) / <alpha-value>)',
        accentContrast: 'rgb(var(--c-accent-contrast) / <alpha-value>)',
        line: 'rgb(var(--c-line) / <alpha-value>)',
      },
      fontFamily: {
        sans: ['Inter', 'Outfit', 'sans-serif'],
      },
      boxShadow: {
        '3d': 'var(--shadow-3d)',
        '3d-hover': 'var(--shadow-3d-hover)',
        'glow-cream': 'var(--shadow-glow)',
        'glow-accent': 'var(--shadow-glow-accent)',
        'ring-inner': 'inset 0 4px 10px rgba(0, 0, 0, 0.35)',
      },
      backgroundImage: {
        'accent-gradient': 'linear-gradient(115deg, rgb(var(--c-accent)) 0%, rgb(var(--c-accent-2)) 55%, rgb(var(--c-accent-3)) 100%)',
      },
      animation: {
        'orbit-1': 'orbit1 12s linear infinite',
        'orbit-2': 'orbit2 18s linear infinite reverse',
        'orbit-3': 'orbit3 24s linear infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'gradient-x': 'gradientX 8s ease infinite',
        'spin-slow': 'spin 14s linear infinite',
      },
      keyframes: {
        orbit1: {
          '0%': { transform: 'rotate(0deg) rotateX(65deg) rotateY(15deg)' },
          '100%': { transform: 'rotate(360deg) rotateX(65deg) rotateY(15deg)' },
        },
        orbit2: {
          '0%': { transform: 'rotate(0deg) rotateX(45deg) rotateY(-25deg)' },
          '100%': { transform: 'rotate(360deg) rotateX(45deg) rotateY(-25deg)' },
        },
        orbit3: {
          '0%': { transform: 'rotate(0deg) rotateX(75deg) rotateY(35deg)' },
          '100%': { transform: 'rotate(360deg) rotateX(75deg) rotateY(35deg)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.35', transform: 'scale(0.98)' },
          '50%': { opacity: '0.75', transform: 'scale(1.02)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-12px) rotate(2deg)' },
        },
        gradientX: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
    },
  },
  plugins: [],
}
