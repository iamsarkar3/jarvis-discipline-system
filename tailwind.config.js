/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#2E2937',
        rose: { 50: '#FFF5F7', 100: '#FDEAF0', 200: '#F9D6E2', 400: '#E988A8', 500: '#DA6089' },
        lavender: { 50: '#F8F6FF', 100: '#F0ECFF', 200: '#E4DFFF', 400: '#A898D8', 500: '#8877BC' },
        cream: '#FFF9F0',
        gold: { 100: '#FFF3D3', 300: '#EABB63', 400: '#D99A38' },
      },
      fontFamily: { sans: ['Inter', 'sans-serif'], display: ['Fraunces', 'serif'] },
      boxShadow: { soft: '0 12px 35px rgba(88, 66, 106, 0.08)', float: '0 20px 50px rgba(69, 48, 84, 0.15)' },
    },
  },
  plugins: [],
}
