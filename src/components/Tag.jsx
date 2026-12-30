import clsx from 'clsx'

export function Tag({ children, variant = 'medium' }) {
  return (
    <span
      className={clsx(
        'font-mono text-2xs uppercase',
        variant === 'medium' && 'border border-muted px-1.5'
      )}
    >
      {children}
    </span>
  )
}
