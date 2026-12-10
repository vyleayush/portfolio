/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.js',
    './scripts/**/*.mjs',
    './work/**/*.html'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Josefin Sans"', 'sans-serif'],
        display: ['"Josefin Sans"', 'sans-serif'],
      },
      colors: {
        canvas: '#F2F4F7',
        sage: {
          DEFAULT: '#6F825E',
          dark: '#4D5D40',
          deep: '#1F2A24',
        },
        limevolt: {
          DEFAULT: '#DDF247',
          hover: '#D0E82E',
        },
        ink: '#17231E',
      },
    },
  },
  plugins: [],
};
