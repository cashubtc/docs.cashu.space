import { navigation } from '@/lib/navigation'

const SITE_URL = 'https://docs.cashu.space'

export default function Sitemap() {
  return null
}

export function getServerSideProps({ res }) {
  let urls = navigation
    .flatMap((group) => group.links)
    .map(({ href }) => `  <url><loc>${SITE_URL}${href}</loc></url>`)

  res.setHeader('Content-Type', 'application/xml')
  res.setHeader('Cache-Control', 'public, max-age=86400')
  res.write(
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...urls,
      '</urlset>',
      '',
    ].join('\n')
  )
  res.end()

  return { props: {} }
}
