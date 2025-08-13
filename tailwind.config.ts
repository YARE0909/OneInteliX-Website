// tailwind.config.ts
import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: 'class', // using class strategy for next-themes
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        glass: {
          light: 'rgba(255,255,255,0.55)',
          dark: 'rgba(17,25,40,0.55)',
        },
      },
      boxShadow: {
        neo: '8px 8px 16px rgba(0,0,0,0.12), -8px -8px 16px rgba(255,255,255,0.65)',
        'neo-inset': 'inset 6px 6px 12px rgba(0,0,0,0.12), inset -6px -6px 12px rgba(255,255,255,0.5)',
        'glass-sm': '0 8px 32px 0 rgba(31, 38, 135, 0.2)',
      },
      backdropBlur: {
        xs: '2px',
      },
      borderRadius: {
        glass: '16px',
      },
    },
  },
  plugins: [],
}
export default config
