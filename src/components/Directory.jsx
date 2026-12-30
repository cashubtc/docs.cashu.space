import { createContext, useContext } from 'react'
import clsx from 'clsx'

import { Heading } from '@/components/Heading'

const LevelContext = createContext(3)

/**
 * A list of named things, one row each. Entry names are h3 headings; on a page
 * without h2 headings pass level={2}.
 */
export function Directory({ level = 3, children }) {
  return (
    <LevelContext.Provider value={level}>
      <div className="wide mb-8 mt-6 border-t border-hair">{children}</div>
    </LevelContext.Provider>
  )
}

/**
 * `id` is filled in at build time from `name`, by the same rule as headings
 * (see mdx/rehype.mjs). Pass it by hand when the name is not a plain string in
 * an .mdx file, for example when mapping over a data file.
 */
export function Entry({ name, id, href, host, platform, index, children }) {
  let level = useContext(LevelContext)

  return (
    <div
      className={clsx(
        'grid gap-x-6 gap-y-1 border-b border-hair py-5',
        index && 'sm:grid-cols-[6rem_minmax(0,1fr)]'
      )}
    >
      {index && (
        <p className="m-0 font-mono text-xs leading-[1.45rem] text-muted">
          {index}
        </p>
      )}
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <Heading level={level} id={id} anchor={!href} className="m-0 text-h3">
            {href ? <a href={href}>{name}</a> : name}
          </Heading>
          {platform && (
            <p className="m-0 font-mono text-xs text-muted">{platform}</p>
          )}
        </div>
        {host && (
          <p className="m-0 font-mono text-xs text-muted [overflow-wrap:anywhere]">
            {host}
          </p>
        )}
        <div className="mt-1.5 max-w-text text-body [&>p+p]:mt-3 [&>p]:m-0">
          {children}
        </div>
      </div>
    </div>
  )
}
