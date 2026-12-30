import { Card, CardGrid } from '@/components/Card'
import { Heading } from '@/components/Heading'

const features = [
  {
    name: 'Open-source Ecash',
    description:
      'Cashu is a free and open-source protocol. Anyone can run a mint.',
  },
  {
    name: 'Bearer token',
    description:
      'Whoever holds a token can spend it. A payment is settled once the receiver swaps it at the mint.',
  },
  {
    name: 'Privacy focused',
    description:
      'Blind signatures preserve user privacy. Transactions are peer-to-peer.',
  },
  {
    name: 'Programmable',
    description:
      'Cashu tokens support spending conditions like P2PK and HTLCs.',
  },
  {
    name: 'Ecash for the web',
    description: 'Ecash payments can be included in web requests.',
  },
  {
    name: 'Range of application',
    description: 'Use Cashu for your website. Or a whole bank.',
  },
]

export function Features() {
  return (
    <>
      <Heading id="features">Features</Heading>
      <CardGrid>
        {features.map((feature) => (
          <Card key={feature.name} title={feature.name}>
            {feature.description}
          </Card>
        ))}
      </CardGrid>
    </>
  )
}
