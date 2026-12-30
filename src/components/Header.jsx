import Link from 'next/link'
import { useRouter } from 'next/router'

import { GitHubIcon } from '@/components/icons/SocialIcons'
import { Logo } from '@/components/Logo'
import { MobileMenu, MobileMenuButton } from '@/components/MobileMenu'
import { ModeToggle } from '@/components/ModeToggle'
import { Search } from '@/components/Search'
import { siteLinks } from '@/lib/navigation'

function SiteLink({ href, children }) {
  let { pathname } = useRouter()

  return (
    <li>
      <Link
        href={href}
        aria-current={href === pathname ? 'page' : undefined}
        className="relative block whitespace-nowrap px-2.5 py-[5px] text-[0.9375rem] font-medium leading-tight text-white/[.66]"
      >
        {children}
        <span className="nav-plate" aria-hidden="true">
          {children}
        </span>
      </Link>
    </li>
  )
}

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-plate">
      <div className="flex h-header items-stretch">
        <Link
          href="/"
          aria-label="Cashu Docs home"
          className="focus-inset flex flex-none items-center bg-paper px-4 text-ink sm:px-5"
        >
          <Logo />
        </Link>
        <div className="on-plate flex min-w-0 flex-auto items-center justify-end gap-1 pl-4 pr-2 text-ink lg:gap-3 lg:pr-4">
          <Search />
          <nav aria-label="cashu.space" className="hidden lg:block">
            <ul role="list" className="flex items-center gap-1">
              {siteLinks.map((link) => (
                <SiteLink key={link.title} href={link.href}>
                  {link.title}
                </SiteLink>
              ))}
            </ul>
          </nav>
          <a
            href="https://github.com/cashubtc"
            aria-label="Cashu on GitHub"
            className="focus-inset hidden h-10 w-10 flex-none items-center justify-center text-muted transition-colors hover:bg-chalk hover:text-ink lg:flex"
          >
            <GitHubIcon className="h-[18px] w-[18px]" />
          </a>
          <ModeToggle />
          <MobileMenuButton />
        </div>
      </div>
      <MobileMenu />
    </header>
  )
}
