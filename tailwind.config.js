/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#ff4081', // Pink
        secondary: '#3f51b5', // Indigo
        accent: '#4caf50', // Green
        danger: '#f44336', // Red
        warning: '#ff9800', // Orange
      }
    },
  },
  plugins: [],
}