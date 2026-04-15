/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fdf8ec',
          100: '#f8edcf',
          200: '#efd59a',
          300: '#e3b85f',
          400: '#d99c36',
          500: '#d4af37', // Gold
          600: '#bf8a29',
          700: '#a26a23',
          800: '#865521',
          900: '#70461f',
          950: '#41260e',
        },
        vintage: {
          black: '#0a0a0a',
          dark: '#1a1a1a',
          gray: '#2d2d2d',
          accent: '#d4af37',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
