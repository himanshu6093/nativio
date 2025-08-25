/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'coffee': {
          50: '#FEFCF9',
          100: '#FDF5E6',
          200: '#F5E6D3',
          300: '#E6D2B5',
          400: '#D4B896',
          500: '#C19A6B',
          600: '#A0794F',
          700: '#8B4513',
          800: '#6F3609',
          900: '#5D2F08',
        },
        'cream': {
          50: '#FFFEF9',
          100: '#FFFCF0',
          200: '#FEF7E0',
          300: '#FDEFD1',
          400: '#FCE4B6',
          500: '#F5D5AE',
          600: '#E8C4A0',
          700: '#D4A574',
          800: '#C08552',
          900: '#A0692F',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
};