/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#F7F7F4',
          primary: '#171717',
          secondary: '#777777',
          accent: '#B8DCCB',
          surface: '#FFFFFF',
          border: '#E9E9E5',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Manrope', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 50px -20px rgba(23, 23, 23, 0.08)',
        card: '0 8px 30px -12px rgba(23, 23, 23, 0.06)',
      },
    },
  },
  plugins: [],
};
