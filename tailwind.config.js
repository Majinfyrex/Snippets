/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      // Palette de couleurs personnalisée pour le thème sombre
      colors: {
        'dark-bg': '#0f172a',      // slate-900 - Background principal
        'dark-bg-2': '#1e293b',    // slate-800 - Background secondaire
        'dark-border': '#334155',  // slate-700 - Bordures
      }
    },
  },
  plugins: [],
}
