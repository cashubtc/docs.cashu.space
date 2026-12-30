import { Card, CardGrid } from '@/components/Card'
import { Heading } from '@/components/Heading'

const resources = [
  {
    href: '/resources/learn',
    name: 'Learn about Cashu',
    description: 'Presentations and tutorials about Cashu and Chaumian ecash.',
  },
  {
    href: '/resources/podcasts',
    name: 'Podcasts',
    description: 'Podcasts about Cashu and Chaumian ecash and privacy.',
  },
  {
    href: '/projects',
    name: 'Explore Projects',
    description:
      'Explore the different Open Source Cashu apps that have been built so far.',
  },
  {
    href: '/protocol',
    name: 'Cashu Protocol',
    description: 'Go deeper into how the Cashu protocol works.',
  },
]

export function Resources() {
  return (
    <>
      <Heading id="resources">Resources</Heading>
      <CardGrid>
        {resources.map((resource) => (
          <Card key={resource.href} href={resource.href} title={resource.name}>
            {resource.description}
          </Card>
        ))}
      </CardGrid>
    </>
  )
}
