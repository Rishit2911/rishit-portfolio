export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0B1020',
        panel: '#11182D',
        accent: '#7CFFB2',
        blue: '#7AA2FF',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(124,255,178,0.18)',
      }
    },
  },
  plugins: [],
}