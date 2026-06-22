/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Barber theme: dark coffee/charcoal with gold/brass accents
        primary: {
          50: '#faf7f2',
          100: '#f0e9df',
          200: '#e0d0bc',
          300: '#c9a87c',
          400: '#b8945f',
          500: '#a67c4b',
          600: '#8b6339',
          700: '#6e4f2e',
          800: '#5a4127',
          900: '#4a3821',
          950: '#2d2418',
        },
        accent: {
          400: '#d4a853',
          500: '#c4983d',
          600: '#a67c2b',
        },
      },
      fontFamily: {
        sans: ['Playfair Display', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
