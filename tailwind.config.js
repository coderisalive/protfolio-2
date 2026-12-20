/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
          800: '#065f46',
          900: '#064e3b',
          950: '#022c22',
        },
        doom: {
          void: '#050806',
          obsidian: '#080e0b',
          armor: '#0c1511',
          plate: '#111d17',
          steel: '#1a2a22',
          emerald: '#10b981',
          pulse: '#22f295',
          gold: '#d4af37',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['"Chakra Petch"', 'Outfit', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        'doom-sm': '0 4px 20px -4px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(16, 185, 129, 0.12)',
        'doom-md': '0 12px 36px -10px rgba(0, 0, 0, 0.85), 0 0 24px -8px rgba(16, 185, 129, 0.25)',
        'doom-glow': '0 0 28px -4px rgba(16, 185, 129, 0.45)',
      },
    },
  },
  plugins: [],
}
