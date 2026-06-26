/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'soft-pink': '#FFF0F5',
        'cream': '#FDF6E3',
        'rose-gold': '#E8A87C',
        'dark-charcoal': '#4A3A3A',
        'mid-gray': '#6B5B5B',
        'light-gray': '#A09090',
      }
    },
  },
  plugins: [],
}