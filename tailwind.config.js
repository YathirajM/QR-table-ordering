/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      colors: {
        gold: {
          50: '#FFF8E6',
          100: '#FFEDC2',
          200: '#FFE18A',
          300: '#FFD44D',
          400: '#FFC400',
          500: '#E6B300',
          600: '#CC9D00',
          700: '#B38800',
          800: '#997400',
          900: '#806000',
        },
        terracotta: {
          50: '#F4F1EC',
          100: '#E9E2DC',
          200: '#D2C9BD',
          300: '#B8AF9D',
          400: '#9F967D',
          500: '#867D5D',
          600: '#6D653D',
          700: '#544D2D',
          800: '#3A361D',
          900: '#211E0D',
        },
      },
      backdropBlur: {
        xs: '2px',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [],
}