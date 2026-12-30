import Link from 'next/link'

import { GitHubIcon, NostrIcon, XIcon } from '@/components/icons/SocialIcons'

const socialLinks = [
  { title: 'X', href: 'https://x.com/CashuBTC', icon: XIcon },
  {
    title: 'Nostr',
    href: 'https://primal.net/p/nprofile1qqs0y3tvskgs9gpgxxu5ahgz3fmms3rzmxt504qceqtz4a6pdgfwlkghwl6j8',
    icon: NostrIcon,
  },
  { title: 'GitHub', href: 'https://github.com/cashubtc', icon: GitHubIcon },
]

export function Footer() {
  return (
    <footer className="on-plate bg-black text-ink">
      <div className="mx-auto max-w-[96rem] px-5 py-12 sm:px-8">
        <div className="flex items-end justify-between gap-6">
          <p className="text-[clamp(3rem,6vw,5rem)] font-semibold leading-none tracking-[-0.02em]">
            Cashu
          </p>
          <div className="-mr-3 flex">
            {socialLinks.map(({ title, href, icon: Icon }) => (
              <a
                key={title}
                href={href}
                aria-label={`Cashu on ${title}`}
                className="focus-inset flex h-11 w-11 items-center justify-center text-muted transition-colors hover:text-ink"
              >
                <Icon className="h-6 w-6" />
              </a>
            ))}
          </div>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-hair pt-6 text-sm text-body">
          <p>Chaumian ecash for bitcoin</p>
          <ul
            role="list"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            <li>
              <a
                href="https://cashu.space"
                className="inline-block py-1 transition-colors hover:text-ink"
              >
                cashu.space
              </a>
            </li>
            <li>
              <Link
                href="/contribute"
                className="inline-block py-1 transition-colors hover:text-ink"
              >
                Donate
              </Link>
            </li>
            <li suppressHydrationWarning>© {new Date().getFullYear()}</li>
            <li>MIT Licensed</li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
