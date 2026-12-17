/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#166534',
        'forest-hover': '#15803D',
        'light-green': '#DCFCE7',
        ink: '#1F2937',
        muted: '#64748B',
        border: '#E2E8F0',
        canvas: '#F8FAFC',
        info: '#0EA5E9',
        warning: '#F59E0B',
        danger: '#DC2626'
      },
      fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      boxShadow: { card: '0 8px 24px rgba(15, 23, 42, 0.05)' }
    }
  },
  plugins: []
};
