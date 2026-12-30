import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { Navigation } from '@/components/Navigation'
import { PageFooter } from '@/components/PageFooter'
import { Prose } from '@/components/Prose'
import { SectionProvider } from '@/components/SectionProvider'
import { TableOfContents } from '@/components/TableOfContents'

export function Layout({ children, sections = [] }) {
  return (
    <SectionProvider sections={sections}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Header />
      <div
        id="page"
        className="flex min-h-[calc(100vh-theme(spacing.header))] flex-col"
      >
        <div className="mx-auto flex w-full max-w-[96rem] flex-auto">
          <div className="hidden w-72 flex-none border-r border-hair lg:block">
            <Navigation
              aria-label="Documentation"
              className="sticky top-header max-h-[calc(100vh-theme(spacing.header))] overflow-y-auto px-5 py-8"
            />
          </div>
          <div className="flex min-w-0 flex-auto justify-between gap-12 px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
            <div className="min-w-0 max-w-wide flex-auto">
              <main id="main-content" tabIndex={-1} className="scroll-mt-20">
                <Prose as="article">{children}</Prose>
              </main>
              <PageFooter />
            </div>
            <TableOfContents className="sticky top-28 hidden max-h-[calc(100vh-9rem)] w-56 flex-none self-start overflow-y-auto xl:block" />
          </div>
        </div>
        <Footer />
      </div>
    </SectionProvider>
  )
}
