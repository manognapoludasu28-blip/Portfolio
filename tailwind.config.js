/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        graphite: '#0b0d12',
        'graphite-2': '#0f1422',
        panel: '#121826',
        'panel-2': '#171f32',
        electric: '#4f8bff',
        cyan: '#5ce6ff',
        violet: '#8b5cf6',
      },
      boxShadow: {
        'glow-blue': '0 0 40px rgba(79, 139, 255, 0.35)',
        'glow-cyan': '0 0 45px rgba(92, 230, 255, 0.28)',
        'glow-violet': '0 0 45px rgba(139, 92, 246, 0.28)',
      },
    },
  },
  plugins: [],
}
