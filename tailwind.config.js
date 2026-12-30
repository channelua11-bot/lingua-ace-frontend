/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Sora"', 'system-ui', 'sans-serif'],
        body: ['"Manrope"', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          50: '#f6f7fb',
          100: '#eceef6',
          200: '#d5d9ec',
          300: '#b1badb',
          400: '#8794c4',
          500: '#6573ac',
          600: '#505b90',
          700: '#414974',
          800: '#383e5f',
          900: '#2e3450',
          950: '#14172b',
        },
        aurora: {
          violet: '#7c6cf6',
          cyan: '#22d3ee',
          mint: '#4ade80',
          peach: '#fda46f',
          rose: '#fb7199',
        },
      },
      animation: {
        'blob-slow': 'blobDrift 18s ease-in-out infinite alternate',
        'blob-slower': 'blobDrift 26s ease-in-out infinite alternate-reverse',
        'pulse-ring': 'pulseRing 1.6s cubic-bezier(0.4,0,0.6,1) infinite',
        'wave-bar': 'waveBar 0.9s ease-in-out infinite',
        'celebrate': 'celebratePop 0.6s cubic-bezier(0.34,1.56,0.64,1) both',
        'confetti-fall': 'confettiFall 1.8s ease-in forwards',
        'flip-in': 'flipIn 0.45s cubic-bezier(0.22,1,0.36,1) both',
        'shimmer': 'shimmer 2.2s linear infinite',
      },
      keyframes: {
        blobDrift: {
          '0%': { transform: 'translate(0,0) scale(1)' },
          '50%': { transform: 'translate(40px,-30px) scale(1.12)' },
          '100%': { transform: 'translate(-30px,25px) scale(0.94)' },
        },
        pulseRing: {
          '0%': { transform: 'scale(1)', opacity: '0.55' },
          '100%': { transform: 'scale(1.9)', opacity: '0' },
        },
        waveBar: {
          '0%,100%': { transform: 'scaleY(0.3)' },
          '50%': { transform: 'scaleY(1)' },
        },
        celebratePop: {
          '0%': { transform: 'scale(0.6)', opacity: '0' },
          '70%': { transform: 'scale(1.08)', opacity: '1' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        confettiFall: {
          '0%': { transform: 'translateY(-10px) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(120px) rotate(280deg)', opacity: '0' },
        },
        flipIn: {
          '0%': { transform: 'rotateX(14deg) translateY(14px)', opacity: '0' },
          '100%': { transform: 'rotateX(0) translateY(0)', opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
};
