/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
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
  plugins: [],
};
