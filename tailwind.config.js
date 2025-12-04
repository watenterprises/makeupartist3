/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#D4A373', // Warm Earth/Gold
        secondary: '#FAEDCD', // Cream
        accent: '#CCD5AE', // Sage
        dark: '#333333',
        light: '#FEFAE0',
        blush: '#FFF0F3', // Soft Blush
        gold: '#C5A059', // Muted Gold
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}
