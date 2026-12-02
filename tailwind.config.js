/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Forest green scale — the primary brand colour.
        forest: {
          50: '#f3f7f3',
          100: '#e3ece3',
          200: '#c5d9c6',
          300: '#9dbe9f',
          400: '#6f9872',
          500: '#4e7c53',
          600: '#3c6342',
          700: '#2f4f36',
          800: '#27402d',
          900: '#203527',
          950: '#111e16',
        },
        // Cream white — page backgrounds and surfaces.
        cream: {
          50: '#fdfbf6',
          100: '#faf6ec',
          200: '#f3ecdb',
          300: '#e9dfc6',
        },
        // Warm terracotta — accents, badges and highlights.
        terracotta: {
          50: '#fbf3ef',
          100: '#f6e3d9',
          300: '#e0a684',
          500: '#c96f42',
          600: '#b05a30',
          700: '#914727',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
