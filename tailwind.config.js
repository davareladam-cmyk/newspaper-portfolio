/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: 'var(--paper)',
        'paper-dark': 'var(--paper-dark)',
        ink: 'var(--ink)',
        'ink-light': 'var(--ink-light)',
        'ink-faint': 'var(--ink-faint)',
        rule: 'var(--rule)',
        'accent-red': 'var(--accent-red)',
        'accent-red-dim': 'var(--accent-red-dim)',
      },
      fontFamily: {
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        body: ['var(--font-baskerville)', 'Georgia', 'serif'],
        byline: ['var(--font-im-fell)', 'Georgia', 'serif'],
        mono: ['var(--font-courier)', 'Courier New', 'monospace'],
        ui: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.5s ease-out forwards',
        'type-in': 'typeIn 0.04s steps(1) forwards',
        'dot-fill': 'dotFill 0.3s ease forwards',
        'draw-line': 'drawLine 1s ease forwards',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        dotFill: {
          '0%': { opacity: '0.2' },
          '100%': { opacity: '1' },
        },
        drawLine: {
          '0%': { height: '0%' },
          '100%': { height: '100%' },
        },
      },
    },
  },
  plugins: [],
}
