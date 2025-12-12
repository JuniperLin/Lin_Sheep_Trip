export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'paper': '#fdfbf7',
        'primary': '#ff9ecd', // Sakura pink
        'secondary': '#88ccca', // Teal
        'accent': '#ffd966', // Yellow
        'text-main': '#4a4a4a',
      },
      fontFamily: {
        'hand': ['"Patrick Hand"', 'cursive'],
        'body': ['"Zen Maru Gothic"', 'sans-serif'],
      },
      backgroundImage: {
        'paper-texture': "url('/paper-texture.png')", // We will need to ensure this asset exists
      }
    },
  },
  plugins: [],
}
