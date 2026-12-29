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
          cyan: '#00D2FF',
          accent: '#00C896',
          highlight: '#FFD84D',
          dark: '#060919',
          darker: '#03050D',
          card: '#0E1430',
          cardLight: '#151D42',
          border: '#1E294B',
          borderLight: 'rgba(255, 255, 255, 0.12)',
          light: '#F8FAFC',
          text: '#1E293B',
          subtext: '#94A3B8',
          muted: '#64748B',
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
        '4xl': '32px',
      },
      boxShadow: {
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.45)',
        'glow-primary': '0 0 30px rgba(109, 93, 246, 0.4)',
        'glow-cyan': '0 0 30px rgba(0, 210, 255, 0.35)',
        'glow-accent': '0 0 25px rgba(0, 200, 150, 0.35)',
        'card-hover': '0 20px 40px -10px rgba(109, 93, 246, 0.3)',
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 3s infinite',
        'gradient': 'gradient 8s ease infinite',
        'marquee': 'marquee 28s linear infinite',
        'marquee-reverse': 'marquee-reverse 28s linear infinite',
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
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
      },
    },
  },
  plugins: [],
};
