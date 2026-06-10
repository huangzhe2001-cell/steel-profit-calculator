/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        steel: {
          50: '#f6f8f9',
          100: '#e8eef1',
          300: '#9fb0bb',
          500: '#607586',
          700: '#354554',
          900: '#17212b',
        },
      },
      boxShadow: {
        panel: '0 18px 45px rgba(23, 33, 43, 0.08)',
      },
    },
  },
  plugins: [],
};
