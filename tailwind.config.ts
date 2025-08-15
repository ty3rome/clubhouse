import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
    './src/styles/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          green: '#39FF14',
          purple: '#8A2BE2'
        },
        matrix: '#0aff9d'
      },
      animation: {
        scanlines: 'scanlines 6s linear infinite',
        float: 'float 6s ease-in-out infinite'
      },
      keyframes: {
        scanlines: {
          '0%, 100%': { backgroundPosition: '0 0' },
          '50%': { backgroundPosition: '0 4px' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-4px)' }
        }
      }
    }
  },
  plugins: [require('tailwindcss-animate')]
}

export default config



