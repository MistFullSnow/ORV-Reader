import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        starstream: {
          50: '#eef8ff',
          100: '#d8efff',
          200: '#b9e3ff',
          300: '#87d2ff',
          400: '#4fb6ff',
          500: '#2595ff',
          600: '#0e76f5',
          700: '#095ee0',
          800: '#0e4db5',
          900: '#11438e',
          950: '#0b295b',
        },
        constellation: {
          gold: '#ffd166',
          amber: '#f4a261',
          aura: 'rgba(255, 209, 102, 0.15)',
        },
        outergod: {
          void: '#13091f',
          crimson: '#e63946',
          purple: '#9d4edd',
          glow: 'rgba(157, 78, 221, 0.25)',
        },
      },
      fontFamily: {
        sans: [
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        serif: [
          'Georgia',
          'Cambria',
          '"Times New Roman"',
          'Times',
          'serif',
        ],
        mono: [
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Monaco',
          'Consolas',
          '"Liberation Mono"',
          '"Courier New"',
          'monospace',
        ],
        reader: [
          'Georgia',
          'Cambria',
          '"Times New Roman"',
          'Times',
          'serif',
        ],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow-system': 'glowSystem 2s ease-in-out infinite alternate',
        'shimmer-gold': 'shimmerGold 3s ease-in-out infinite',
        'float-particle': 'floatParticle 8s linear infinite',
      },
      keyframes: {
        glowSystem: {
          '0%': { boxShadow: '0 0 15px rgba(37, 149, 255, 0.3)' },
          '100%': { boxShadow: '0 0 25px rgba(37, 149, 255, 0.65)' },
        },
        shimmerGold: {
          '0%': { textShadow: '0 0 8px rgba(255, 209, 102, 0.4)' },
          '50%': { textShadow: '0 0 18px rgba(255, 209, 102, 0.8), 0 0 30px rgba(244, 162, 97, 0.4)' },
          '100%': { textShadow: '0 0 8px rgba(255, 209, 102, 0.4)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
