/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["*.html", "*.js"],
  theme: {
    extend: {
      colors: {
        'purple': 'hsl(259, 100%, 65%)',
        'light-red': 'hsl(0, 100%, 67%)',
        'white': 'hsl(0, 100%, 100%)',
        'grey-100': 'hsl(0, 0%, 94%)',
        'grey-200': 'hsl(0, 0%, 86%)',
        'grey-500': 'hsl(0, 1%, 44%)',
        'black': 'hsl(0, 0%, 8%)',
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      fontSize: {
        'input': '32px',
      },
    },
  },
  plugins: [],
}

