/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0A0B0D',
        'surface-1': '#111317',
        'surface-2': '#171A1F',
        border: 'rgba(255,255,255,0.07)',
        'text-1': '#F4F5F6',
        'text-2': '#A4A8AE',
        'text-3': '#6B6F76',
        accent: '#B7F04A',
        pos: '#45D69A',
        neg: '#FF6470',
        warn: '#FFC24B',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
        display: ['"Clash Display"', 'Inter', 'sans-serif'],
      },
      borderRadius: {
        control: '6px',
        panel: '10px',
      },
      boxShadow: {
        panel: '0 1px 0 rgba(255,255,255,0.05) inset, 0 4px 24px rgba(0,0,0,0.25)',
        'panel-light': '0 1px 0 rgba(0,0,0,0.03) inset, 0 4px 24px rgba(0,0,0,0.06)',
      },
    },
  },
  plugins: [],
}
