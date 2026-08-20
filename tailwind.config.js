/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FBF8F3',
          100: '#F7F1E8',
          200: '#EFE3D2',
          300: '#E4D2B8',
        },
        beige: {
          400: '#D9C7A8',
          500: '#C9B48E',
          600: '#B59A6E',
        },
        brown: {
          400: '#8B6B4A',
          500: '#6E512E',
          600: '#5A4023',
          700: '#46301A',
          800: '#3A2817',
          900: '#2A1B0F',
        },
        gold: {
          400: '#D4AF6A',
          500: '#C19A4B',
          600: '#A87E33',
        },
      },
      fontFamily: {
        serif: ['"Bodoni Moda"', 'Georgia', 'serif'],
        sans: ['"Manrope"', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.7s ease forwards',
        'fade-in': 'fadeIn 0.6s ease forwards',
        'float': 'float 3s ease-in-out infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(28px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
};
