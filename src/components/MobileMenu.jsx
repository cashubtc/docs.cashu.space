import { useEffect } from 'react'
import Link from 'next/link'
import clsx from 'clsx'
import { create } from 'zustand'

import { Navigation } from '@/components/Navigation'
import { siteLinks } from '@/lib/navigation'

const BUTTON_ID = 'menu-button'
const PANEL_ID = 'menu-panel'

export const useMobileMenuStore = create((set) => ({
  isOpen: false,
  close: () => set({ isOpen: false }),
  toggle: () => set((state) => ({ isOpen: !state.isOpen })),
}))

export function MobileMenuButton() {
  let { isOpen, toggle } = useMobileMenuStore()
  let bar =
    'absolute inset-x-0 h-[1.5px] bg-current transition-transform duration-200'

  return (
    <button
      id={BUTTON_ID}
      type="button"
      aria-expanded={isOpen}
      aria-controls={PANEL_ID}
      aria-label="Menu"
      onClick={toggle}
      className="focus-inset flex h-10 w-10 flex-none items-center justify-center text-ink transition-colors hover:bg-chalk lg:hidden"
    >
      <span aria-hidden="true" className="relative h-3.5 w-[18px]">
        <span
          className={clsx(
            bar,
            'top-[2px]',
            isOpen && 'translate-y-1 rotate-45'
          )}
        />
        <span
          className={clsx(
            bar,
            'top-[10px]',
            isOpen && '-translate-y-1 -rotate-45'
          )}
        />
      </span>
    </button>
  )
}

export function MobileMenu() {
  let { isOpen, close } = useMobileMenuStore()

  // While open, the page behind cannot be scrolled, clicked or tabbed into.
  useEffect(() => {
    if (!isOpen) {
      return
    }

    let page = document.getElementById('page')
    let root = document.documentElement
    let desktop = window.matchMedia('(min-width: 1024px)')

    function onKeyDown(event) {
      if (event.key === 'Escape' && !event.defaultPrevented) {
        close()
        document.getElementById(BUTTON_ID)?.focus()
      }
    }

    page.inert = true
    root.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', close)

    return () => {
      page.inert = false
      root.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', close)
    }
  }, [isOpen, close])

  return (
    <div id={PANEL_ID} hidden={!isOpen} className="lg:hidden">
      <div
        aria-hidden="true"
        onClick={close}
        className="fade-in fixed inset-0 top-header bg-veil"
      />
      <div className="on-plate fade-in absolute inset-x-0 top-full max-h-[calc(100dvh-theme(spacing.header))] overflow-y-auto overscroll-contain border-t border-hair bg-paper px-1 py-6 sm:px-2">
        <Navigation aria-label="Documentation" />
        <nav
          aria-labelledby="menu-site-links"
          className="mt-8 border-t border-hair pt-6"
        >
          <p
            id="menu-site-links"
            className="px-3 font-mono text-2xs uppercase text-muted"
          >
            cashu.space
          </p>
          <ul role="list" className="mt-2">
            {siteLinks.map((link) => (
              <li key={link.title}>
                <Link
                  href={link.href}
                  className="focus-inset flex min-h-[2.5rem] items-center px-3 text-sm text-body transition-colors hover:bg-chalk hover:text-ink"
                >
                  {link.title}
                </Link>
              </li>
            ))}
            <li>
              <a
                href="https://github.com/cashubtc"
                className="focus-inset flex min-h-[2.5rem] items-center px-3 text-sm text-body transition-colors hover:bg-chalk hover:text-ink"
              >
                GitHub
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  )
}
