/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Space Grotesk"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        paper: '#F4F1EA',
        'paper-card': '#FAF8F3',
        charcoal: '#1A1B18',
        'charcoal-card': '#232521',
        ink: '#171715',
        'ink-muted': '#57564F',
        crimson: '#C84B31',
        ochre: '#B87D28',
        sage: '#3E6B52',
      },
      keyframes: {
        'pulse-subtle': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.45' },
        },
      },
      animation: {
        'pulse-subtle': 'pulse-subtle 2.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
