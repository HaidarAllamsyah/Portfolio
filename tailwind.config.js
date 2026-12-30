/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        charcoal: {
          base: '#141614',
          surface: '#1D201D',
          border: '#2A2F2A',
        },
        ink: {
          primary: '#ECEEE9',
          muted: '#929990',
        },
        sage: {
          DEFAULT: '#94B49F',
          soft: 'rgba(148, 180, 159, 0.12)',
          border: 'rgba(148, 180, 159, 0.28)',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        body: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [],
};
