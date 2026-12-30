import Link from 'next/link'
import clsx from 'clsx'

import { Heading } from '@/components/Heading'

// Keep references such as "NUT-13" on one line.
export function a({ className, children, ...props }) {
  let isNut = typeof children === 'string' && /^NUT-\d+$/.test(children)
  return (
    <Link className={clsx(isNut && 'whitespace-nowrap', className)} {...props}>
      {children}
    </Link>
  )
}
export { Button } from '@/components/Button'
export { Card, CardGrid } from '@/components/Card'
export { CodeGroup, Code as code, Pre as pre } from '@/components/Code'
export { Directory, Entry } from '@/components/Directory'

export const h2 = function H2(props) {
  return <Heading level={2} {...props} />
}

export const h3 = function H3(props) {
  return <Heading level={3} {...props} />
}

export function table(props) {
  return (
    <div
      role="region"
      aria-label="Table"
      tabIndex={0}
      className="wide -mx-1.5 mb-8 mt-6 overflow-x-auto px-1.5"
    >
      <table {...props} />
    </div>
  )
}

function Callout({ label, className, children }) {
  return (
    <div role="note" className={clsx('my-6 border p-5', className)}>
      <p className="m-0 text-sm font-semibold">{label}</p>
      <div className="mt-1 [&>:first-child]:mt-0 [&>:last-child]:mb-0">
        {children}
      </div>
    </div>
  )
}

export function Note({ title = 'Note', children }) {
  return (
    <Callout label={title} className="border-hair">
      {children}
    </Callout>
  )
}

export function Warning({ title = 'Warning', children }) {
  return (
    <Callout label={title} className="border-ink">
      {children}
    </Callout>
  )
}
