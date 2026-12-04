/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: '#faf9f5',
          soft: '#f5f0e8',
          card: '#efe9de',
          white: '#ffffff',
        },
        ink: {
          DEFAULT: '#141413',
          strong: '#252523',
          body: '#3d3d3a',
          muted: '#6c6a64',
          subtle: '#8e8b82',
        },
        hairline: {
          DEFAULT: '#e6dfd8',
          soft: '#ebe6df',
          strong: '#d4cbc0',
        },
        judiciary: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#2d3e8f',
          800: '#162561',
          900: '#0f1c3f',
          950: '#0a1229',
        },
        primary: {
          DEFAULT: '#0f1c3f',
          light: '#2d3e8f',
          dark: '#0a1229',
        },
        secondary: {
          DEFAULT: '#c62828',
          light: '#e53935',
          dark: '#9e1c1c',
        },
        accent: {
          DEFAULT: '#d99b26',
          light: '#f5c842',
          dark: '#9a6700',
        },
        gold: {
          DEFAULT: '#c28b19',
          light: '#f5d76e',
          dark: '#8c6109',
          ink: '#8a5a00',
          soft: '#fdf6e4',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      backgroundImage: {
        'gradient-hero': 'radial-gradient(ellipse 85% 60% at 50% 0%, rgba(212, 175, 55, 0.14) 0%, rgba(238, 242, 255, 0.65) 55%, #faf9f5 100%)',
        'gradient-primary': 'linear-gradient(135deg, #0f1c3f 0%, #243b7a 100%)',
        'gradient-gold': 'linear-gradient(135deg, #b88214 0%, #d9a326 100%)',
        'gradient-card': 'linear-gradient(180deg, #ffffff 0%, #faf9f5 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'gradient': 'gradientShift 15s ease infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'scan': 'scanLine 3s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        gradientShift: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        },
        scanLine: {
          '0%': { transform: 'translateY(0%)' },
          '50%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0%)' }
        }
      },
      boxShadow: {
        'glass': '0 1px 2px rgba(20, 20, 19, 0.04), 0 8px 24px -4px rgba(15, 28, 63, 0.06)',
        'glass-hover': '0 4px 8px rgba(20, 20, 19, 0.06), 0 18px 38px -8px rgba(15, 28, 63, 0.12)',
        'gold-glow': '0 6px 20px -4px rgba(194, 139, 25, 0.35)',
        'blue-glow': '0 8px 24px -4px rgba(15, 28, 63, 0.22)',
      }
    },
  },
  plugins: [],
};
