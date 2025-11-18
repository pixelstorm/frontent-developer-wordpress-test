/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './**/*.php',
    './blocks/**/*.js',
    './assets/**/*.js',
    './template-parts/**/*.php',
    './page-templates/**/*.php',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3B82F6',
        secondary: '#10B981',
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
