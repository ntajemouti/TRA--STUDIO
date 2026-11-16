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
        studio: {
          bg: 'var(--studio-bg, #0A0A0A)',
          card: 'var(--studio-card, #121212)',
          cardHover: 'var(--studio-card-hover, #181818)',
          border: 'var(--studio-border, #232323)',
          borderLight: 'var(--studio-border-light, #323232)',
          red: '#8B0000', // TRA Studio primary brand red (deep red) #8B0000
          redHover: '#A00000', // Hover / pressed shade of the brand red
          burgundy: '#8B0000',
          burgundyLight: '#A00000',
          burgundyDark: '#5C0000',
          muted: 'var(--studio-muted, #8E8E93)',
          subtle: 'var(--studio-subtle, #5A5A60)',
        }
      },
      fontFamily: {
        bebas: ['"Bebas Neue"', 'sans-serif'],
        display: ['"Bebas Neue"', '"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        sans: ['Inter', '"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      letterSpacing: {
        tighter: '0em',
        tight: '0.015em',
        normal: '0.025em',
        wide: '0.06em',
        wider: '0.1em',
        widest: '0.2em',
      },
    },
  },
  plugins: [],
}
