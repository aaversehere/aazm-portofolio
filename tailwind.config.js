/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        themeLight: {
          bg: '#E8E8E8',
          card: '#F4F4F4',
          subtle: '#DCDCDC',
          border: '#D0D0D0',
          text: '#0D0D0D',
          muted: '#666666',
        },
        themeDark: {
          bg: '#0A0A0A',
          card: '#141414',
          subtle: '#1C1C1C',
          border: '#262626',
          text: '#F5F5F5',
          muted: '#8E8E8E',
        },
        accent: {
          blue: '#2563EB',
          cyan: '#06B6D4',
        }
      },
      fontFamily: {
        heading: ['"Space Grotesk"', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'marquee': 'marquee 25s linear infinite',
        'marquee-reverse': 'marquee-reverse 25s linear infinite',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        }
      }
    },
  },
  plugins: [],
}
