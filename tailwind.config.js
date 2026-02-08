/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        pageBg: '#F0EBE3',
        cardBg: '#E8E4DF',
        profBg: '#E0DDD8',
        lavender: '#C9C1D5',
        olive: '#7E7B42',
        headline: '#1E2A1E',
        body: '#4A4A4A',
        dark: '#2C2C2C',
        divider: '#C5C0BA',
      },
      fontFamily: {
        serif: ['Georgia', 'Times New Roman', 'serif'],
      },
      letterSpacing: {
        'cta': '2.6px',
      },
      borderRadius: {
        'arch': '49% 49% 3% 3% / 33% 33% 2% 2%',
      },
    },
  },
  plugins: [],
}
