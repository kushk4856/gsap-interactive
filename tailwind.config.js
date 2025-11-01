/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./js/**/*.js"
  ],
  theme: {
    extend: {
      fontFamily: {
        'funnel': ['Funnel Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
