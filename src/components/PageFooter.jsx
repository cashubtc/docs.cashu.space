import Link from 'next/link'
import { useRouter } from 'next/router'
import clsx from 'clsx'

import { navigation } from '@/lib/navigation'

const SOURCE_URL =
  'https://github.com/cashubtc/docs.cashu.space/edit/main/src/pages'

function PageLink({ label, page, next = false }) {
  return (
    <Link
      href={page.href}
      rel={next ? 'next' : 'prev'}
      className={clsx(
        'block border border-hair p-5 transition-colors hover:border-ink',
        next && 'text-right sm:col-start-2'
      )}
    >
      <span className="block text-sm text-muted">{label}</span>
      <span className="mt-1 block font-medium">{page.title}</span>
    </Link>
  )
}

export function PageFooter() {
  let { pathname } = useRouter()

  if (pathname === '/404') {
    return null
  }

  let pages = navigation.flatMap((group) => group.links)
  let index = pages.findIndex((page) => page.href === pathname)
  let previous = pages[index - 1]
  let next = index === -1 ? undefined : pages[index + 1]

  return (
    <div className="mt-16 space-y-8 border-t border-hair pt-6">
      <a
        href={`${SOURCE_URL}${pathname === '/' ? '/index' : pathname}.mdx`}
        className="text-sm text-body underline decoration-muted underline-offset-[0.2em] transition-colors hover:text-ink hover:decoration-current"
      >
        Edit this page on GitHub
      </a>
      {(previous || next) && (
        <nav aria-label="Previous and next page">
          <div className="grid gap-3 sm:grid-cols-2">
            {previous && <PageLink label="Previous" page={previous} />}
            {next && <PageLink label="Next" page={next} next />}
          </div>
        </nav>
      )}
    </div>
  )
}
