
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cyber-red': '#FF003C',
        'red-violet': '#E056FD',
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'monospace'],
      },
      boxShadow: {
        'neon': '0 0 5px #FF003C, 0 0 20px #FF003C',
        'neon-violet': '0 0 5px #E056FD, 0 0 20px #E056FD',
      }
    },
  },
  plugins: [],
}
