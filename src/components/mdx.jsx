import Link from 'next/link'
import clsx from 'clsx'

import { Heading } from '@/components/Heading'

export const a = Link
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
      className="wide mb-8 mt-6 overflow-x-auto"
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

export function Row({ children }) {
  return (
    <div className="grid grid-cols-1 items-start gap-x-16 gap-y-10 xl:max-w-none xl:grid-cols-2">
      {children}
    </div>
  )
}

export function Col({ children, sticky = false }) {
  return (
    <div
      className={clsx(
        '[&>:first-child]:mt-0 [&>:last-child]:mb-0',
        sticky && 'xl:sticky xl:top-24'
      )}
    >
      {children}
    </div>
  )
}

export function Properties({ children }) {
  return (
    <ul
      role="list"
      className="my-6 list-none divide-y divide-hair border-y border-hair p-0"
    >
      {children}
    </ul>
  )
}

export function Property({ name, type, children }) {
  return (
    <li className="m-0 px-0 py-4">
      <dl className="m-0 flex flex-wrap items-center gap-x-3 gap-y-2">
        <dt className="sr-only">Name</dt>
        <dd>
          <code>{name}</code>
        </dd>
        <dt className="sr-only">Type</dt>
        <dd className="font-mono text-xs text-muted">{type}</dd>
        <dt className="sr-only">Description</dt>
        <dd className="w-full flex-none [&>:first-child]:mt-0 [&>:last-child]:mb-0">
          {children}
        </dd>
      </dl>
    </li>
  )
}
