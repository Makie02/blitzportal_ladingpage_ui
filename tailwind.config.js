/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        blitz: {
          blue:   '#3A7CA5',
          light:  '#29ABE2',
          accent: '#A8E6F0',
          bg:     '#EAF4FB',
          border: '#C8DFF0',
        },
      },
      fontFamily: {
        heading: ['Sora', 'sans-serif'],
        body:    ['DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}