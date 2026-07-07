/** @type {import('tailwindcss').Config} */
const config = {
  content: [
    './src/pages/**/*.{js,jsx}',
    './src/components/**/*.{js,jsx}',
    './src/app/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        'deep-navy': '#061321',
        'midnight-black': '#05070D',
        'electric-blue': '#008BFF',
        'cyber-cyan': '#00E5FF',
        'drone-green': '#00FF88',
        'steel-gray': '#AAB4C2',
        'silver-gray': '#C0C8D4',
      },
      fontFamily: {
        orbitron: ['Orbitron', 'sans-serif'],
        rajdhani: ['Rajdhani', 'sans-serif'],
        'dm-sans': ['DM Sans', 'sans-serif'],
        'space-mono': ['Space Mono', 'monospace'],
      },
      animation: {
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'radar-spin': 'radarSpin 4s linear infinite',
        float: 'float 6s ease-in-out infinite',
        'slide-up': 'slideUp 0.8s ease-out',
        'fade-in': 'fadeIn 1s ease-out',
        'count-up': 'countUp 2s ease-out',
        'drone-fly': 'droneFly 20s linear infinite',
        'satellite-orbit': 'satelliteOrbit 30s linear infinite',
        'grid-flow': 'gridFlow 20s linear infinite',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 5px rgba(0, 139, 255, 0.3)' },
          '50%': { boxShadow: '0 0 20px rgba(0, 139, 255, 0.8)' },
        },
        radarSpin: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(50px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        droneFly: {
          '0%': { transform: 'translateX(-100%) translateY(0)' },
          '25%': { transform: 'translateX(25%) translateY(-30px)' },
          '50%': { transform: 'translateX(50%) translateY(10px)' },
          '75%': { transform: 'translateX(75%) translateY(-20px)' },
          '100%': { transform: 'translateX(200%) translateY(0)' },
        },
        satelliteOrbit: {
          '0%': { transform: 'rotate(0deg) translateX(150px) rotate(0deg)' },
          '100%': { transform: 'rotate(360deg) translateX(150px) rotate(-360deg)' },
        },
        gridFlow: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '50px 50px' },
        },
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(rgba(0, 139, 255, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 139, 255, 0.05) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
};

module.exports = config;
