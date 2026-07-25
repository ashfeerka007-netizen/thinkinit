/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#6D5DF6',
          secondary: '#2C3EFD',
          accent: '#00C896',
          highlight: '#FFD84D',
          dark: '#0B1020',
          darker: '#060A14',
          card: '#131A2E',
          border: '#1E2942',
          light: '#F8FAFC',
          text: '#1E293B',
          subtext: '#64748B',
          muted: '#94A3B8',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '24px',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
        'glow-primary': '0 0 25px rgba(109, 93, 246, 0.35)',
        'glow-accent': '0 0 25px rgba(0, 200, 150, 0.35)',
        'card-hover': '0 20px 30px -10px rgba(109, 93, 246, 0.2)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'gradient': 'gradient 8s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
    },
  },
  plugins: [],
};
