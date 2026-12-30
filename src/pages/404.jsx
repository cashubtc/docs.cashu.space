import { Button } from '@/components/Button'
import { useSearchStore } from '@/components/Search'

export default function NotFound() {
  let openSearch = useSearchStore((s) => s.open)

  return (
    <div className="not-prose py-8">
      <p className="font-mono text-xs text-muted">nut:404</p>
      <h1 className="mt-6 text-display">Not specified.</h1>
      <p className="mt-6 max-w-text text-lead">
        There is no page at this address. It may have moved, or it may never
        have existed.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/">Docs home</Button>
        <Button variant="secondary" onClick={openSearch}>
          Search the docs
        </Button>
      </div>
    </div>
  )
}

export function getStaticProps() {
  return { props: { title: 'Page not found' } }
}
