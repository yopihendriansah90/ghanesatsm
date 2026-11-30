module.exports = {
  content: ['./index.html', './script.js', './tools/**/*.mjs'],
  theme: {
    extend: {
      fontFamily: { sans: ['Plus Jakarta Sans', 'sans-serif'] },
      colors: {
        navy: '#082d6b',
        blue: '#1478e8',
        sky: '#f0f8ff',
        yellow: '#ffd21e',
      },
      boxShadow: { soft: '0 15px 40px rgba(8, 45, 107, .10)' },
    },
  },
};
