import localFont from 'next/font/local'

// The only place that names the site fonts. To change the typeface, replace
// the file and weight range in `sans`.
export const sans = localFont({
  src: [{ path: './PublicSans.woff2', weight: '400 600', style: 'normal' }],
  display: 'swap',
})

export const mono = localFont({
  src: './GeistMono-Regular.woff2',
  weight: '400',
  display: 'swap',
})
