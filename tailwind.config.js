/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'weather-primary': '#1e40af',
        'weather-secondary': '#3b82f6',
        'weather-accent': '#60a5fa',
      }
    },
  },
  plugins: [],
}
