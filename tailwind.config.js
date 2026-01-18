/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF5722', // Deep Orange
        secondary: '#FF8A65', // Lighter Orange
        dark: {
          900: '#121212', // Main Background
          800: '#1E1E1E', // Surface/Cards
          700: '#2C2C2C', // Border/Separator
        }
      }
    },
  },
  plugins: [],
}
