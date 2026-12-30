/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        obsidian: '#06080d',
        surface: '#0c1018',
        cyanAccent: '#22d3ee',
        amberAccent: '#f59e0b',
      },
      boxShadow: {
        hud: '0 0 0 1px rgba(148,163,184,0.12), 0 20px 50px -20px rgba(0,0,0,0.85)',
        glowCyan: '0 0 30px -8px rgba(34,211,238,0.45)',
      },
    },
  },
  plugins: [],
};
