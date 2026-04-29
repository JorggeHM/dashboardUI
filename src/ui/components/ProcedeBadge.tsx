import type { Dictamen } from '@api/types'

export default function ProcedeBadge({ value }: { value: Dictamen }) {
  if (value === 'PROCEDE') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-bioh-green-10 px-3 py-1 font-text-primary text-xs font-semibold tracking-wider text-bioh-green">
        <span className="h-1.5 w-1.5 rounded-full bg-bioh-green" />
        PROCEDE
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-bioh-orange-10 px-3 py-1 font-text-primary text-xs font-semibold tracking-wider text-bioh-orange">
      <span className="h-1.5 w-1.5 rounded-full bg-bioh-orange" />
      NO PROCEDE
    </span>
  )
}
