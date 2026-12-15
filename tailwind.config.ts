import type { Config } from 'tailwindcss';
const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: { accent: '#C8FF3D', cyan: '#5EF2FF', cream: '#F2EFE9', ink: '#0B0C10' },
      fontFamily: {
        display: ['var(--font-display)'],
        sans: ['var(--font-inter)'],
        hand: ['var(--font-hand)']
      }
    }
  },
  plugins: []
};
export default config;