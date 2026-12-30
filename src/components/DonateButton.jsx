import { Button } from '@/components/Button'

export function DonateButton(props) {
  return (
    <Button href="/contribute" {...props}>
      Donate
    </Button>
  )
}
