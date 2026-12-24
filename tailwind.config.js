/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        cinema: {
          950: '#090708',
          900: '#120D10',
          800: '#1B1317',
          700: '#271B21',
        },
        wine: {
          900: '#3B0F1A',
          700: '#6B1D2F',
          500: '#8E2940',
        },
        rosewood: {
          400: '#C9848A',
          300: '#DFA3A8',
        },
        champagne: {
          400: '#D8B989',
          300: '#EAD3AD',
        },
        ivory: {
          100: '#F6F1EC',
          300: '#C8BDB9',
          500: '#8A7D79',
        },
      },
      boxShadow: {
        editorial: '0 24px 80px -24px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(246, 241, 236, 0.06)',
        glow: '0 0 80px -20px rgba(107, 29, 47, 0.45)',
      },
      keyframes: {
        spinSlow: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        equalizer: {
          '0%, 100%': { transform: 'scaleY(0.3)' },
          '50%': { transform: 'scaleY(1)' },
        },
      },
      animation: {
        'spin-slow': 'spinSlow 14s linear infinite',
        equalizer: 'equalizer 1s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
