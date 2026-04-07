import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        sand: {
          50:  '#fefdfb',
          100: '#fdf8f0',
          200: '#f9ede0',
          300: '#f4dfc7',
          400: '#edc9a3',
          500: '#D6C0B3', // main app background
        },
        magenta: {
          300: '#E05AB8',
          400: '#C8399A',
          500: '#AE2D80', // exact main app color
          600: '#8B1A6B',
        },
        gold: {
          300: '#FFE55C',
          400: '#FFD700',
          500: '#FFA500',
          600: '#FF8C00',
        },
        brown: {
          400: 'rgb(139, 69, 19)',
        },
      },
      animation: {
        float: 'gentle-float 4s ease-in-out infinite',
        glow:  'romantic-glow 3s ease-in-out infinite',
      },
      keyframes: {
        'gentle-float': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%':       { transform: 'translateY(-10px) rotate(1deg)' },
        },
        'romantic-glow': {
          '0%, 100%': { boxShadow: '0 0 15px rgba(139,69,19,0.15)' },
          '50%':       { boxShadow: '0 0 30px rgba(139,69,19,0.25)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
