/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        inferno: {
          black: '#000000',
          darkGray: '#0a0a0a',
          charcoal: '#1a1a1a',
          ember: '#ff4400',
          flame: '#ff6600',
          orange: '#ff8800',
          red: '#cc0000',
          darkRed: '#990000',
          gold: '#ffaa00',
        }
      },
      backgroundImage: {
        'smoke-gradient': 'linear-gradient(135deg, rgba(255,68,0,0.1) 0%, rgba(204,0,0,0.1) 50%, rgba(255,136,0,0.1) 100%)',
        'ember-glow': 'radial-gradient(circle, rgba(255,68,0,0.3) 0%, rgba(204,0,0,0.2) 50%, transparent 100%)',
      },
      boxShadow: {
        'ember': '0 0 20px rgba(255,68,0,0.6), 0 0 40px rgba(255,68,0,0.3)',
        'ember-lg': '0 0 30px rgba(255,68,0,0.8), 0 0 60px rgba(255,68,0,0.4)',
        'flame': '0 0 25px rgba(255,102,0,0.7), 0 0 50px rgba(255,102,0,0.4)',
      },
      animation: {
        'flicker': 'flicker 2s ease-in-out infinite',
        'ember-pulse': 'emberPulse 3s ease-in-out infinite',
        'spark': 'spark 0.8s ease-out',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        flicker: {
          '0%, 100%': { opacity: '1', textShadow: '0 0 10px rgba(255,68,0,0.8), 0 0 20px rgba(255,68,0,0.6)' },
          '50%': { opacity: '0.8', textShadow: '0 0 15px rgba(255,68,0,1), 0 0 30px rgba(255,68,0,0.8)' },
        },
        emberPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255,68,0,0.6), 0 0 40px rgba(255,68,0,0.3)' },
          '50%': { boxShadow: '0 0 30px rgba(255,68,0,0.8), 0 0 60px rgba(255,68,0,0.5)' },
        },
        spark: {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '1' },
          '100%': { transform: 'translateY(-20px) scale(0)', opacity: '0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
      },
      fontFamily: {
        'metal': ['Impact', 'Haettenschweiler', 'Arial Black', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
