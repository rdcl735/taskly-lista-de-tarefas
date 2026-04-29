/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        surface: 'var(--surface)',
        primary: 'var(--primary)',
        secondary: 'var(--secondary)',
        border: 'var(--border)',
        tag: {
          work: '#3b82f6',
          personal: '#10b981',
          study: '#8b5cf6',
        },
        priority: {
          high: '#ef4444',
          medium: '#f59e0b',
          low: '#3b82f6',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        heading: ['"Syne"', 'sans-serif'],
      },
      boxShadow: {
        'float': '0 8px 30px rgba(0,0,0,0.04)',
        'float-dark': '0 8px 30px rgba(0,0,0,0.3)',
      }
    },
  },
  plugins: [],
}
