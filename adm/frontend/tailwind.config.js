/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        fhdod: {
          red: '#dc2626', // Aquele vermelho do logo
          light: '#fef2f2', // Fundo rosado bem claro
        }
      }
    },
  },
  plugins: [],
}