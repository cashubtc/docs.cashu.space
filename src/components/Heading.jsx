import { Children } from 'react'

export function Heading({
  level = 2,
  children,
  id,
  anchor = true,
  ...props
}) {
  let Component = `h${level}`
  // A heading that already contains a link cannot be wrapped in another one.
  let hasLink = Children.toArray(children).some((child) => child.props?.href)

  return (
    <Component id={id} {...props}>
      {anchor && id && !hasLink ? (
        <a href={`#${id}`} className="heading-anchor">
          {children}
        </a>
      ) : (
        children
      )}
    </Component>
  )
}
