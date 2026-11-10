/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        fika: {
          dark: '#131217',
          charcoal: '#222224',
          gray: '#3A3A3C',
          muted: '#7A7A7A',
          light: '#F8F9FA',
          cream: '#F5F2EB',
          accent: '#8FC54D',
          green: '#74A63B',
          olive: '#5A802E',
          wood: '#8C5E3C',
          sand: '#D9C8B4',
          border: '#E7E9ED'
        }
      },
      fontFamily: {
        sans: ['Poppins', 'Roboto', 'sans-serif'],
        serif: ['"Roboto Slab"', 'Georgia', 'serif'],
        display: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(0, 0, 0, 0.06)',
        'card': '0 10px 30px -5px rgba(0, 0, 0, 0.08)',
        'hover': '0 20px 40px -5px rgba(0, 0, 0, 0.12)'
      }
    },
  },
  plugins: [],
}
