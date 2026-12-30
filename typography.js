const listStyles = [
  'decimal',
  'upper-alpha',
  'lower-alpha',
  'upper-roman',
  'lower-roman',
]

module.exports = ({ theme }) => {
  let text = (step) => ({
    fontSize: theme(`fontSize.${step}`)[0],
    ...theme(`fontSize.${step}`)[1],
  })

  return {
    DEFAULT: {
      css: {
        color: 'var(--ink)',
        maxWidth: 'none',
        ...text('base'),

        // Running text stays at a readable width; wide things may go wider.
        '> *': { maxWidth: theme('maxWidth.text') },
        '> :is(table, figure, .wide)': { maxWidth: theme('maxWidth.wide') },

        p: { marginTop: '1.25em', marginBottom: '1.25em' },
        '[class~="lead"]': { ...text('lead'), color: 'var(--body)' },

        // Lists
        'ol, ul': {
          marginTop: '1.25em',
          marginBottom: '1.25em',
          paddingLeft: '1.5rem',
        },
        ul: { listStyleType: 'disc' },
        ol: { listStyleType: listStyles[0] },
        'ol[type="A"]': { listStyleType: listStyles[1] },
        'ol[type="a"]': { listStyleType: listStyles[2] },
        'ol[type="I"]': { listStyleType: listStyles[3] },
        'ol[type="i"]': { listStyleType: listStyles[4] },
        li: {
          marginTop: '0.5em',
          marginBottom: '0.5em',
          paddingLeft: '0.25rem',
        },
        'li::marker': { color: 'var(--muted)' },
        'li > p': { marginTop: '0.5em', marginBottom: '0.5em' },
        ':is(ul, ol) :is(ul, ol)': {
          marginTop: '0.5em',
          marginBottom: '0.5em',
        },

        hr: {
          borderColor: 'var(--hair)',
          borderTopWidth: '1px',
          marginTop: '3rem',
          marginBottom: '3rem',
          maxWidth: theme('maxWidth.wide'),
        },

        blockquote: {
          borderLeftWidth: '1px',
          borderLeftColor: 'var(--ink)',
          color: 'var(--body)',
          marginTop: '2rem',
          marginBottom: '2rem',
          paddingLeft: '1.25rem',
        },

        // Headings
        h1: {
          ...text('h1'),
          marginBottom: '1.5rem',
          maxWidth: theme('maxWidth.wide'),
          textWrap: 'balance',
        },
        h2: { ...text('h2'), marginTop: '3.5rem', marginBottom: '0.75rem' },
        h3: { ...text('h3'), marginTop: '2.25rem', marginBottom: '0.5rem' },
        h4: {
          fontSize: '0.875rem',
          lineHeight: '1.4',
          fontWeight: '500',
          color: 'var(--body)',
          marginTop: '1.75rem',
          marginBottom: '0.5rem',
        },

        // Media
        'img, video, figure': { marginTop: '2rem', marginBottom: '2rem' },
        'figure > *': { marginTop: '0', marginBottom: '0' },
        figcaption: {
          color: 'var(--muted)',
          fontSize: '0.8125rem',
          lineHeight: '1.5',
          marginTop: '0.75rem',
        },

        // Tables
        table: {
          width: '100%',
          textAlign: 'left',
          fontSize: '0.9375rem',
          lineHeight: '1.5',
        },
        'thead tr': { borderBottom: '1px solid var(--ink)' },
        'tbody tr': { borderBottom: '1px solid var(--hair)' },
        th: { fontWeight: '600', verticalAlign: 'bottom' },
        td: { verticalAlign: 'baseline' },
        'th, td': { padding: '0.75rem 1rem 0.75rem 0' },
        ':is(th, td):last-child': { paddingRight: '0' },

        // Inline
        a: {
          color: 'inherit',
          textDecorationLine: 'underline',
          textDecorationColor: 'var(--muted)',
          textDecorationThickness: '1px',
          textUnderlineOffset: '0.2em',
          transition: 'text-decoration-color var(--fast) var(--ease)',
          '&:hover': { textDecorationColor: 'currentColor' },
        },
        strong: { fontWeight: '600' },
        code: {
          fontFamily: theme('fontFamily.mono').join(', '),
          fontSize: '0.875em',
          padding: '0.1em 0.3em',
          backgroundColor: 'var(--chalk)',
          overflowWrap: 'anywhere',
        },

        // Overrides
        ':is(h1, h2, h3, h4) + *': { marginTop: '0' },
        'h1 + h2': { marginTop: '2.5rem' },
        'h2 + h3': { marginTop: '1.25rem' },
        '> :first-child': { marginTop: '0 !important' },
        '> :last-child': { marginBottom: '0 !important' },
      },
    },
  }
}
