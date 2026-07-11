/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef4ff', 100: '#dce8ff', 300: '#8fb4ff',
          500: '#3b6fef', 600: '#2c56d4', 700: '#2242a8',
        },
      },
    },
  },
  plugins: [],
};
