import { Button } from '@/components/Button'

export function BTCPay(props) {
  return (
    <Button
      href="https://pay.withbitcoin.org/api/v1/invoices?storeId=RbgfGTkSr2o1hxjpAv11L6tzq2DHbztHX8BLrsN6Hmn&currency=BTC"
      {...props}
    >
      Donate with BTCPay
    </Button>
  )
}
