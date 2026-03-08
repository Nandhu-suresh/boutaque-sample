/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // We will import these fonts in index.css
        serif: ['"Playfair Display"', 'serif'], 
        sans: ['"Lato"', 'sans-serif'],
      },
      colors: {
        brand: {
          dark: '#1c1917',   // Stone-900: Softer than black
          primary: '#800020', // Deep Burgundy/Maroon (Royal feel)
          gold: '#D4AF37',   // Muted Gold for accents
          cream: '#F5F5F4',  // Warm light grey background
        }
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        }
      }
    },
  },
  plugins: [],
}