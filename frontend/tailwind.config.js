/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        aura: {
          black: '#050505',
          carbon: '#0a0a0a',
          charcoal: '#141414',
          gold: '#c9a962',
          'gold-light': '#dfc88a',
          'gold-dark': '#9a7b3f',
          champagne: '#d4af37',
          muted: '#8a8a8a',
          light: '#f5f0e6',
        },
        luxury: {
          dark: '#050505',
          gold: '#c9a962',
          light: '#f5f0e6',
          accent: '#9a7b3f',
        },
      },
      fontFamily: {
        display: ['Cinzel', 'Georgia', 'serif'],
        sans: ['Montserrat', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        carbon: `
          linear-gradient(135deg, rgba(255,255,255,0.04) 25%, transparent 25%),
          linear-gradient(225deg, rgba(255,255,255,0.04) 25%, transparent 25%),
          linear-gradient(45deg, rgba(255,255,255,0.04) 25%, transparent 25%),
          linear-gradient(315deg, rgba(255,255,255,0.04) 25%, transparent 25%)
        `,
        'gold-shine': 'linear-gradient(135deg, #dfc88a 0%, #c9a962 45%, #9a7b3f 100%)',
      },
      boxShadow: {
        gold: '0 0 30px rgba(201, 169, 98, 0.15)',
        'gold-lg': '0 8px 40px rgba(201, 169, 98, 0.2)',
      },
    },
  },
  plugins: [],
}
