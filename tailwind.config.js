/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1E3A8A', // Industrial blue
        secondary: '#F97316', // Safety orange
        accent: '#FFC72C', // Golden yellow
        concrete: {
          light: '#F3F4F6',
          DEFAULT: '#D1D5DB',
          dark: '#6B7280',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
