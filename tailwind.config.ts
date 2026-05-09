import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: '#132238',
        mint: '#2DD4BF',
        coral: '#FB7185',
        sun: '#FBBF24',
        skysoft: '#7DD3FC',
        grape: '#A78BFA'
      },
      boxShadow: {
        glow: '0 20px 60px rgba(45, 212, 191, 0.22)',
        card: '0 18px 50px rgba(19, 34, 56, 0.12)'
      },
      animation: {
        float: 'float 4.5s ease-in-out infinite',
        pop: 'pop 0.35s ease-out both',
        shimmer: 'shimmer 2.4s linear infinite'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        pop: {
          '0%': { transform: 'scale(0.94)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-240px 0' },
          '100%': { backgroundPosition: '240px 0' }
        }
      }
    }
  },
  plugins: []
} satisfies Config;
