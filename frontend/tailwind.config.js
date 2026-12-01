/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: { colors: { ink: '#152238', brand: { 50: '#eef3ff', 100: '#dce7ff', 500: '#456fe8', 600: '#315bd0', 700: '#2849ad' } }, boxShadow: { soft: '0 12px 35px rgba(20, 34, 56, .08)' } } },
  plugins: [],
};
