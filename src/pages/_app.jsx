import Head from 'next/head'
import { Router, useRouter } from 'next/router'
import { MDXProvider } from '@mdx-js/react'

import { Layout } from '@/components/Layout'
import * as mdxComponents from '@/components/mdx'
import { useMobileMenuStore } from '@/components/MobileMenu'
import { mono, sans } from '@/fonts'

import '@/styles/tailwind.css'
import '@/styles/dark.css'

const SITE_URL = 'https://docs.cashu.space'
const SITE_NAME = 'Cashu Docs'
const DEFAULT_DESCRIPTION =
  'Documentation for Cashu, a free and open-source Chaumian ecash protocol for Bitcoin.'

function onRouteChange() {
  useMobileMenuStore.getState().close()
}

Router.events.on('routeChangeStart', onRouteChange)
Router.events.on('hashChangeStart', onRouteChange)

function Metadata({ title, description = DEFAULT_DESCRIPTION }) {
  let { pathname } = useRouter()
  let isHome = pathname === '/'
  let fullTitle = isHome || !title ? SITE_NAME : `${title} | ${SITE_NAME}`

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="theme-color" content="#18181b" />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={isHome ? SITE_NAME : title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={`${SITE_URL}/512x512.png`} />
      <meta name="twitter:card" content="summary" />
      {pathname !== '/404' && (
        <>
          <meta
            property="og:url"
            content={`${SITE_URL}${isHome ? '' : pathname}`}
          />
          <link rel="canonical" href={`${SITE_URL}${isHome ? '' : pathname}`} />
        </>
      )}
    </Head>
  )
}

export default function App({ Component, pageProps }) {
  return (
    <>
      {/* On :root so that dialogs, which render outside #__next, get it too. */}
      <style jsx global>{`
        :root {
          --font-sans: ${sans.style.fontFamily};
          --font-mono: ${mono.style.fontFamily};
        }
      `}</style>
      <Metadata {...pageProps} />
      <MDXProvider components={mdxComponents}>
        <Layout {...pageProps}>
          <Component {...pageProps} />
        </Layout>
      </MDXProvider>
    </>
  )
}
