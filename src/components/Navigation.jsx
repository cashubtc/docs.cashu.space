import { useId } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'
import clsx from 'clsx'

import { useSectionStore } from '@/components/SectionProvider'
import { navigation } from '@/lib/navigation'

function NavLink({ href, active, children }) {
  return (
    <Link
      href={href}
      aria-current={active ? 'page' : undefined}
      className={clsx(
        'focus-inset flex min-h-[2.5rem] items-center px-3 py-1.5 text-sm transition-colors lg:min-h-[2rem]',
        active
          ? 'bg-ink font-medium text-paper'
          : 'text-body hover:bg-chalk hover:text-ink'
      )}
    >
      {children}
    </Link>
  )
}

function PageSections({ href }) {
  let sections = useSectionStore((s) => s.sections)

  // From xl these are in the "On this page" column instead.
  return (
    <ul role="list" className="my-1 ml-3 border-l border-hair xl:hidden">
      {sections.map((section) => (
        <li key={section.id}>
          <Link
            href={`${href}#${section.id}`}
            className="focus-inset flex min-h-[2.5rem] items-center py-1.5 pl-3 pr-2 text-sm text-body transition-colors hover:text-ink lg:min-h-[2rem]"
          >
            {section.title}
          </Link>
        </li>
      ))}
    </ul>
  )
}

function NavigationGroup({ group }) {
  let { pathname } = useRouter()
  let hasSections = useSectionStore((s) => s.sections.length > 1)
  let id = useId()

  return (
    <li>
      <p id={id} className="px-3 font-mono text-2xs uppercase text-muted">
        {group.title}
      </p>
      <ul role="list" aria-labelledby={id} className="mt-2">
        {group.links.map((link) => (
          <li key={link.href}>
            <NavLink href={link.href} active={link.href === pathname}>
              {link.title}
            </NavLink>
            {link.href === pathname && hasSections && (
              <PageSections href={link.href} />
            )}
          </li>
        ))}
      </ul>
    </li>
  )
}

export function Navigation(props) {
  return (
    <nav {...props}>
      <ul role="list" className="space-y-8">
        {navigation.map((group) => (
          <NavigationGroup key={group.title} group={group} />
        ))}
      </ul>
    </nav>
  )
}
