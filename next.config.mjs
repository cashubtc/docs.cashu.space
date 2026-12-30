import nextMDX from '@next/mdx'
import { remarkPlugins } from './mdx/remark.mjs'
import { rehypePlugins } from './mdx/rehype.mjs'
import { recmaPlugins } from './mdx/recma.mjs'

const withMDX = nextMDX({
  options: {
    remarkPlugins,
    rehypePlugins,
    recmaPlugins,
    providerImportSource: '@mdx-js/react',
  },
})

// Pages that were removed. Their addresses may still be linked elsewhere.
const redirects = {
  '/why-cashu': '/',
  '/apps': '/projects',
  '/clients': '/wallets',
  '/resources/guides/nostr': '/projects',
  '/resources/guides/nutstash': '/wallets#nutstash',
  '/resources/guides/python-mint': '/mints',
  '/resources/guides/python-wallet': '/wallets#nutshell',
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: 'standalone',
  pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'mdx'],
  experimental: {
    scrollRestoration: true,
  },
  async redirects() {
    return Object.entries(redirects).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }))
  },
}

export default withMDX(nextConfig)
