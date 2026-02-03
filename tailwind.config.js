/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'deep-black': '#050505',
        'carbon': '#121212',
        'neon-yellow': '#F5D861', // Dark Netflix yellow-ish
        'electric-blue': '#00F0FF',
        'alert-red': '#FF2A2A',
      },
      fontFamily: {
        'mono': ['"Fira Code"', 'monospace'], // Tech feel
        'sans': ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      }
    },
  },
  plugins: [],
}
