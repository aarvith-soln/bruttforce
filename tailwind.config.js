/** BRUTTFORCE by Aarvith design tokens: Cream 60 / Deep Teal 30 / Coral 10 */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#F1EEE8',
        teal: { DEFAULT: '#0E4F4A' },
        ink: '#0A2B28', // text colour; 5:1 on coral, 12:1 on cream
        coral: '#FF6F5E',
      },
      fontFamily: {
        sans: ['Inter', '"Noto Sans Tamil"', '"Noto Sans Devanagari"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: { glass: '0 8px 32px rgba(14,79,74,0.12)' },
    },
  },
  plugins: [],
};
