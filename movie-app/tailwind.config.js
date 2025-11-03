/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'inferno-red': '#ff4500',
        'inferno-orange': '#ff8c00',
        'ember': '#ff6347',
      },
      fontFamily: {
        'metal': ['Orbitron', 'sans-serif'],
      },
      animation: {
        'flicker': 'flicker 2s infinite',
        'ember-float': 'emberFloat 3s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'smoke-wave': 'smokeWave 20s ease-in-out infinite',
      },
      keyframes: {
        flicker: {
          '0%, 100%': { opacity: '1', textShadow: '0 0 20px #ff4500, 0 0 40px #ff4500' },
          '50%': { opacity: '0.8', textShadow: '0 0 10px #ff4500, 0 0 20px #ff4500' },
        },
        emberFloat: {
          '0%, 100%': { transform: 'translateY(0px)', opacity: '0.7' },
          '50%': { transform: 'translateY(-10px)', opacity: '1' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255, 69, 0, 0.5)' },
          '50%': { boxShadow: '0 0 40px rgba(255, 69, 0, 0.8)' },
        },
        smokeWave: {
          '0%, 100%': { transform: 'translateX(0) translateY(0)' },
          '25%': { transform: 'translateX(5%) translateY(-5%)' },
          '50%': { transform: 'translateX(-5%) translateY(5%)' },
          '75%': { transform: 'translateX(5%) translateY(-5%)' },
        },
      },
    },
  },
  plugins: [],
}
