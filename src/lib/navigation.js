export const navigation = [
  {
    title: 'Start here',
    links: [
      { title: 'Introduction', href: '/' },
      { title: 'Get started', href: '/get-started' },
      { title: 'Risks and privacy', href: '/risks-and-privacy' },
    ],
  },
  {
    title: 'Use Cashu',
    links: [
      { title: 'Choose a wallet', href: '/wallets' },
      { title: 'Accept payments', href: '/merchants' },
      { title: 'Projects', href: '/projects' },
    ],
  },
  {
    title: 'Build',
    links: [
      { title: 'How Cashu works', href: '/protocol' },
      { title: 'NUTs', href: '/nuts' },
      { title: 'Libraries', href: '/libraries' },
      { title: 'Run a mint', href: '/mints' },
    ],
  },
  {
    title: 'More',
    links: [
      { title: 'FAQ', href: '/faq' },
      { title: 'Talks and tutorials', href: '/resources/learn' },
      { title: 'Podcasts', href: '/resources/podcasts' },
      { title: 'Contribute and donate', href: '/contribute' },
    ],
  },
]

// Header links. They match the cashu.space header, except that Spec goes
// straight to the NUTs instead of the docs home.
export const siteLinks = [
  { title: 'Wallets', href: 'https://cashu.space/wallets' },
  { title: 'Protocol', href: 'https://cashu.space/#why-cashu' },
  { title: 'Implementations', href: 'https://cashu.space/#implementations' },
  { title: 'Spec', href: '/nuts' },
]
