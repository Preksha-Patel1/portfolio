/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#050B18',
        bgAlt: '#091122',
        card: '#0F1A30',
        chip: '#152340',
        line: '#243656',
        ink: '#F8FAFC',
        muted: '#CBD5E1',
        subtle: '#94A3B8',
        accent: '#60A5FA',
        accentBright: '#93C5FD',
        accentSoft: '#132B52',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', '"Times New Roman"', 'serif'],
        sans: ['"Inter"', '"Instrument Sans Variable"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono Variable"', '"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        page: '1160px',
      },
    },
  },
  plugins: [],
};
