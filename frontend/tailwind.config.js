/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
<<<<<<< HEAD
  theme: {
    extend: {
      colors: {
        ink: '#211a2b',
        brand: {
          50: '#faf5ff',
          100: '#f1e5fc',
          500: '#aa48ef',
          600: '#922fe0',
          700: '#7b22c5',
        },
      },
      boxShadow: { soft: '0 12px 35px rgba(52, 21, 78, .08)' },
    },
  },
=======
  theme: { extend: { colors: { ink: '#152238', brand: { 50: '#eef3ff', 100: '#dce7ff', 500: '#456fe8', 600: '#315bd0', 700: '#2849ad' } }, boxShadow: { soft: '0 12px 35px rgba(20, 34, 56, .08)' } } },
>>>>>>> 0b2bf00e3f4975365a76228b594eab58065b08c9
  plugins: [],
};
