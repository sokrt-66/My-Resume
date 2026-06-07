/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FFFEF9',
          100: '#FAF8F5',
          200: '#F5F2ED',
          300: '#E8E4DE',
          400: '#D4CEC4',
        },
        accent: {
          DEFAULT: '#8B7355',
          light: '#A69076',
          dark: '#6B5B4F',
        },
        forest: {
          DEFAULT: '#2D4A3E',
          light: '#3D6A54',
          dark: '#1D3A2E',
        },
        gold: {
          DEFAULT: '#C4A77D',
          light: '#D4BC9A',
          dark: '#B08E62',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Noto Sans SC', 'sans-serif'],
        display: ['Playfair Display', 'Noto Serif SC', 'serif'],
        serif: ['Playfair Display', 'Noto Serif SC', 'serif'],
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(0, 0, 0, 0.07), 0 10px 20px -2px rgba(0, 0, 0, 0.04)',
        'elegant': '0 10px 40px -10px rgba(139, 115, 85, 0.15)',
        'lift': '0 20px 50px -12px rgba(0, 0, 0, 0.15)',
      }
    },
  },
  plugins: [],
}
