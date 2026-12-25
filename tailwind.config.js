/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          teal: '#0B4F4A',
          'teal-deep': '#073834',
          'teal-light': '#136B64',
          mint: '#CFF5E7',
          'mint-soft': '#E9FAF3',
          coral: '#FF6B5E',
          'coral-hover': '#F05648',
          bg: '#F7FAF9',
          ink: '#172B2A',
          muted: '#526765',
          line: '#DDE8E5',
        },
      },
      fontFamily: {
        heading: ['Sora', 'Noto Sans Tamil', 'system-ui', 'sans-serif'],
        body: ['Inter', 'Noto Sans Tamil', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 8px 30px rgba(11, 79, 74, 0.06)',
        card: '0 14px 40px rgba(11, 79, 74, 0.08)',
        elevated: '0 22px 60px rgba(11, 79, 74, 0.14)',
        coral: '0 10px 26px rgba(255, 107, 94, 0.30)',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.25rem',
      },
    },
  },
  plugins: [],
};
