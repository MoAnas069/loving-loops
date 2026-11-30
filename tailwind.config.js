/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        atelier: {
          bg: '#FBF9F5',
          'bg-secondary': '#F2EDE4',
          text: '#211E1C',
          'text-secondary': '#655E57',
          botanical: '#4E5F4B',
          'botanical-dark': '#2C3A2A',
          ribbon: '#D4A999',
          'ribbon-light': '#F5ECE7',
          border: '#E4DCD3',
          surface: '#FFFFFF',
        }
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        accent: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      aspectRatio: {
        '4/5': '4 / 5',
        '3/4': '3 / 4',
        '5/4': '5 / 4',
      },
      animation: {
        'float-slow': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        }
      }
    },
  },
  plugins: [],
}
