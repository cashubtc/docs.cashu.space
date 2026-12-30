import { Directory, Entry } from '@/components/Directory'
import { nuts } from '@/data/nuts'

/** One group of NUTs from src/data/nuts.js. */
export function NutList({ group }) {
  return (
    <Directory>
      {nuts[group].map((nut) => (
        <Entry
          key={nut.number}
          id={`nut-${nut.number}`}
          index={`NUT-${nut.number}`}
          name={nut.title}
          href={nut.href}
        >
          {nut.summary}
        </Entry>
      ))}
    </Directory>
  )
}
