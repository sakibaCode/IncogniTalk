/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F3F4F6', // Light gray from the image
        primary: '#8A151B', // Deep red/burgundy
        secondary: '#AB2830', // Lighter red
        card: '#FFFFFF', 
        textDark: '#1F2937', 
        textMuted: '#6B7280',
        borderLight: '#E5E7EB',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
      }
    },
  },
  plugins: [],
}
