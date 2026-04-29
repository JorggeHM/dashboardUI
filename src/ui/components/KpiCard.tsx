import type { ReactNode } from 'react'

interface KpiCardProps {
  label: string
  value: string | number
  hint?: string
  icon?: ReactNode
  accent?: 'blue' | 'green' | 'orange'
}

const accentBg: Record<NonNullable<KpiCardProps['accent']>, string> = {
  blue: 'bg-bioh-blue-10 text-bioh-blue',
  green: 'bg-bioh-green-10 text-bioh-green',
  orange: 'bg-bioh-orange-10 text-bioh-orange',
}

export default function KpiCard({
  label,
  value,
  hint,
  icon,
  accent = 'blue',
}: KpiCardProps) {
  return (
    <div className="flex items-start gap-4 rounded-2xl border border-bioh-black-10 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg ${accentBg[accent]}`}
      >
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <div className="truncate font-text-secondary text-xs font-semibold uppercase tracking-wider text-bioh-black-70">
          {label}
        </div>
        <div className="mt-1 font-text-primary text-2xl font-bold text-bioh-black">
          {value}
        </div>
        {hint ? (
          <div className="mt-1 text-xs text-bioh-black-50">{hint}</div>
        ) : null}
      </div>
    </div>
  )
}
