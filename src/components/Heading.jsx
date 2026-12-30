import { Children } from 'react'

import { Tag } from '@/components/Tag'

function Eyebrow({ tag, label }) {
  if (!tag && !label) {
    return null
  }

  return (
    <div className="flex items-center gap-x-3">
      {tag && <Tag>{tag}</Tag>}
      {label && <span className="font-mono text-xs text-muted">{label}</span>}
    </div>
  )
}

export function Heading({
  level = 2,
  children,
  id,
  tag,
  label,
  anchor = true,
  ...props
}) {
  let Component = `h${level}`
  // A heading that already contains a link cannot be wrapped in another one.
  let hasLink = Children.toArray(children).some((child) => child.props?.href)

  return (
    <>
      <Eyebrow tag={tag} label={label} />
      <Component id={id} style={{ scrollMarginTop: '5.5rem' }} {...props}>
        {anchor && id && !hasLink ? (
          <a href={`#${id}`} className="heading-anchor">
            {children}
          </a>
        ) : (
          children
        )}
      </Component>
    </>
  )
}
