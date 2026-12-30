import Link from 'next/link'
import clsx from 'clsx'

export function CardGrid({ children }) {
  return (
    <ul
      role="list"
      className="not-prose wide mb-8 mt-6 grid list-none gap-px border border-hair bg-hair p-0 sm:grid-cols-2"
    >
      {children}
    </ul>
  )
}

/** With `href` the whole cell is a link. */
export function Card({ title, href, children }) {
  let Component = href ? Link : 'div'

  return (
    <li className="flex bg-paper sm:last:odd:col-span-2">
      <Component
        {...(href && { href })}
        className={clsx(
          'group block flex-auto p-5',
          href && 'focus-inset transition-colors hover:bg-chalk'
        )}
      >
        <span
          className={clsx(
            'block font-semibold',
            href &&
              'underline decoration-muted decoration-1 underline-offset-[0.2em] group-hover:decoration-current'
          )}
        >
          {title}
        </span>
        <span className="mt-1 block text-body">{children}</span>
      </Component>
    </li>
  )
}
