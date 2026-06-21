/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        luxury: {
          dark: '#0f172a',
          gold: '#fbbf24',
          light: '#f8fafc',
          accent: '#b45309'
        }
      }
    },
  },
  plugins: [],
}
