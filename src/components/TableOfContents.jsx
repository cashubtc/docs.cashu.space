import clsx from 'clsx'

import { useSectionStore } from '@/components/SectionProvider'

export function TableOfContents({ className }) {
  let sections = useSectionStore((s) => s.sections)
  let activeSection = useSectionStore((s) => s.activeSection)

  if (sections.length < 2) {
    return null
  }

  return (
    <nav aria-labelledby="on-this-page" className={className}>
      <p id="on-this-page" className="font-mono text-2xs uppercase text-muted">
        On this page
      </p>
      <ul role="list" className="mt-3">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              aria-current={section.id === activeSection ? 'true' : undefined}
              className={clsx(
                'focus-inset block border-l py-1.5 pl-3 text-sm transition-colors',
                section.id === activeSection
                  ? 'border-ink font-medium text-ink'
                  : 'border-hair text-body hover:text-ink'
              )}
            >
              {section.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
