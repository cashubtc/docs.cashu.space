import Link from 'next/link'
import clsx from 'clsx'

const base =
  'inline-flex items-center justify-center whitespace-nowrap border px-6 py-3 text-xs font-medium uppercase leading-tight tracking-[0.06em] no-underline transition-colors'
const primary =
  'border-ink bg-ink text-paper hover:border-body hover:bg-body active:bg-edge'
const secondary = 'border-muted text-ink hover:border-ink hover:bg-chalk'

const variantStyles = {
  primary: [base, primary],
  secondary: [base, secondary],
}

export function Button({ variant = 'primary', className, children, ...props }) {
  let Component = props.href ? Link : 'button'

  return (
    <Component className={clsx(variantStyles[variant], className)} {...props}>
      {children}
    </Component>
  )
}
