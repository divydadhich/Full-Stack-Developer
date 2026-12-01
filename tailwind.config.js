/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        navy: {
          DEFAULT: '#0a0f1e',
          50: '#f0f4ff',
          100: '#e0e8ff',
          200: '#c7d4ff',
          300: '#a3b8ff',
          400: '#7a95ff',
          500: '#1e293b',
          600: '#131b2e',
          700: '#111827',
          800: '#0d1424',
          900: '#0a0f1e',
          950: '#060a14',
        },
      },
      backgroundImage: {
        'divy-stage':
          'radial-gradient(ellipse at 78% 62%, #f8e7ee 0%, transparent 47%), radial-gradient(ellipse at 12% 20%, #fff5f8 0%, transparent 42%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease forwards',
        'divy-enter': 'divyEnter 0.6s ease-out both',
        'divy-breath': 'divyBreath 5.2s ease-in-out infinite',
        'panel-reveal': 'panelReveal 0.25s ease-out both',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        divyEnter: {
          from: { opacity: '0', transform: 'translateY(12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        divyBreath: {
          '0%, 100%': { transform: 'translateY(0) scale(1)' },
          '50%': { transform: 'translateY(-2px) scale(1.003)' },
        },
        panelReveal: {
          from: { opacity: '0', transform: 'translateY(6px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
