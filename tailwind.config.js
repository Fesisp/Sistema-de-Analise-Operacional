/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        army: {
          900: '#06130b',
          800: '#0b2014',
          700: '#059669',
          600: '#10B981',
          500: '#34D399',
          light: '#A7F3D0',
        },
        gold: {
          500: '#EAB308',
          600: '#D97706',
          400: '#FACC15'
        },
        dark: {
          bg: '#090d16',
          card: '#0f172a',
          border: '#1e293b',
          hover: '#1e293b'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'Roboto Mono', 'monospace']
      }
    },
  },
  plugins: [],
};
