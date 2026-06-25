/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#0D0D0D',
        inksoft: '#161213',
        crimson: { 1: '#8B0000', 2: '#C8102E' },
        gold: { DEFAULT: '#D4AF37', soft: '#E9CF86' },
        cream: '#F8F1E7',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        serif2: ['"Cormorant Garamond"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      backgroundSize: {
        '300': '300% 300%',
      },
      keyframes: {
        gradientShift: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        twinkle: {
          from: { opacity: 0.5 },
          to: { opacity: 1 },
        },
        floaty: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-22px) rotate(4deg)' },
        },
        bob: {
          '0%, 100%': { transform: 'translate(-50%, 0)' },
          '50%': { transform: 'translate(-50%, 10px)' },
        },
      },
      animation: {
        gradientShift: 'gradientShift 18s ease infinite',
        twinkle: 'twinkle 7s ease-in-out infinite alternate',
        floaty: 'floaty 9s ease-in-out infinite',
        bob: 'bob 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
