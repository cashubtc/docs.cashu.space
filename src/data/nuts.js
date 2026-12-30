// The NUTs shown on /nuts. When a NUT is added or changes status upstream,
// update it here: https://github.com/cashubtc/nuts#specifications
const SPEC_URL = 'https://github.com/cashubtc/nuts/blob/main'

function nut(number, title, summary) {
  return { number, title, summary, href: `${SPEC_URL}/${number}.md` }
}

function legacyNut(number, title, summary) {
  return { number, title, summary, href: `${SPEC_URL}/legacy/${number}.md` }
}

export const nuts = {
  mandatory: [
    nut(
      '00',
      'Cryptography and models',
      'Blind signatures, proofs and the token format'
    ),
    nut(
      '01',
      'Mint public keys',
      'How a mint publishes the keys it signs with'
    ),
    nut('02', 'Keysets and fees', 'Units, key rotation and input fees'),
    nut(
      '03',
      'Swapping tokens',
      'Exchange ecash for fresh ecash. This is how you receive a payment'
    ),
    nut('04', 'Minting tokens', 'Pay a mint and get ecash'),
    nut(
      '05',
      'Melting tokens',
      'Return ecash and have the mint make a payment'
    ),
    nut(
      '06',
      'Mint info',
      'What a mint supports, its limits and its contact details'
    ),
    nut(
      '20',
      'Signature on mint quote',
      'Lock a mint quote to a key, so that a leaked quote ID cannot be used to claim your ecash'
    ),
  ],
  paymentMethods: [
    nut('23', 'BOLT11', 'Lightning invoices'),
    nut('25', 'BOLT12', 'Reusable Lightning offers'),
    nut('30', 'On-chain', 'Bitcoin addresses'),
    nut(
      '15',
      'Partial multi-path payments',
      'Pay one Lightning invoice from several mints'
    ),
    nut('29', 'Batched minting', 'Mint several paid quotes in one request'),
    nut(
      '08',
      'Lightning fee return',
      'Get back the unused part of the fee reserve'
    ),
  ],
  paymentRequests: [
    nut(
      '18',
      'Payment requests',
      'Ask for an amount, unit and mint in a standard format'
    ),
    nut(
      '26',
      'Payment request Bech32m encoding',
      'A shorter format that suits QR codes'
    ),
    nut('24', 'HTTP 402 Payment Required', 'Charge for web pages and APIs'),
  ],
  spendingConditions: [
    nut('10', 'Spending conditions', 'Lock ecash to keys, a time or a hash'),
    nut(
      '28',
      'Pay to blinded key (P2BK)',
      'Lock ecash to a key without showing the mint whose key it is'
    ),
  ],
  backup: [
    nut(
      '13',
      'Deterministic secrets',
      "Derive a wallet's ecash from a seed phrase"
    ),
    nut(
      '09',
      'Restore signatures',
      'Ask the mint to resend its signatures, so that a wallet can be restored'
    ),
    nut(
      '27',
      'Nostr mint backup',
      'Keep an encrypted backup of your mint list on Nostr'
    ),
  ],
  mintAccess: [
    nut('21', 'Clear authentication', 'Limit a mint to users who log in'),
    nut(
      '22',
      'Blind authentication',
      'Limit a mint to registered users without showing which one makes a request'
    ),
  ],
  transport: [
    nut(
      '07',
      'Token state check',
      'Ask the mint whether ecash is spent or pending'
    ),
    nut('16', 'Animated QR codes', 'Show large tokens as a series of QR codes'),
    nut('17', 'WebSockets', 'Get live updates on quotes and ecash state'),
    nut(
      '19',
      'Cached responses',
      'Repeat a request safely after a lost connection'
    ),
  ],
  legacy: [
    legacyNut('11', 'Pay to public key (P2PK)', 'Lock ecash to a public key'),
    legacyNut(
      '12',
      'DLEQ proofs',
      "Verify the mint's signature without contacting the mint"
    ),
    legacyNut(
      '14',
      'Hashed timelock contracts (HTLCs)',
      'Lock ecash to a hash, with a time limit'
    ),
  ],
}
