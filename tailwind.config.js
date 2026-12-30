/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./{src,mdx}/**/*.{js,mjs,jsx,mdx}'],
  darkMode: 'class',
  theme: {
    fontSize: {
      '2xs': ['0.75rem', { lineHeight: '1.25rem' }],
      xs: ['0.8125rem', { lineHeight: '1.25rem' }],
      sm: ['0.875rem', { lineHeight: '1.25rem' }],
      base: ['1rem', { lineHeight: '1.6' }],
      lead: ['1.125rem', { lineHeight: '1.55' }],
      h3: [
        '1.125rem',
        { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '600' },
      ],
      h2: [
        '1.5rem',
        { lineHeight: '1.2', letterSpacing: '-0.015em', fontWeight: '600' },
      ],
      h1: [
        'clamp(2rem, 4vw, 3rem)',
        { lineHeight: '1.05', letterSpacing: '-0.015em', fontWeight: '600' },
      ],
      display: [
        'clamp(3rem, 6vw, 5rem)',
        { lineHeight: '0.95', letterSpacing: '-0.02em', fontWeight: '600' },
      ],
    },
    // The site has no rounded corners and no shadows.
    borderRadius: { none: '0', DEFAULT: '0' },
    boxShadow: { none: 'none' },
    typography: require('./typography'),
    extend: {
      colors: {
        paper: 'var(--paper)',
        ink: 'var(--ink)',
        body: 'var(--body)',
        muted: 'var(--muted)',
        hair: 'var(--hair)',
        chalk: 'var(--chalk)',
        edge: 'var(--edge)',
        veil: 'var(--veil)',
        plate: 'var(--plate)',
        'plate-strip': 'var(--plate-strip)',
        'pane-edge': 'var(--pane-edge)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'Menlo', 'monospace'],
      },
      // Running text, and the wider step for tables, code and lists of links.
      maxWidth: { text: '40rem', wide: '50rem' },
      spacing: { header: '3.5rem' },
      transitionDuration: { DEFAULT: '150ms' },
      transitionTimingFunction: { DEFAULT: 'var(--ease)' },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}
