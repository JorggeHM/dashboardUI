import { Tag } from 'antd'
import type { EstatusQueja } from '@api/types'

const STATUS_STYLES: Record<EstatusQueja, { color: string; label: string }> = {
  PENDIENTE: { color: 'orange', label: 'PENDIENTE' },
  EN_PROCESO: { color: 'blue', label: 'EN PROCESO' },
  RESUELTO: { color: 'green', label: 'RESUELTO' },
}

export default function StatusBadge({ status }: { status: EstatusQueja }) {
  const { color, label } = STATUS_STYLES[status]
  return (
    <Tag
      color={color}
      className="!font-text-primary !text-xs !font-semibold !tracking-wider"
    >
      {label}
    </Tag>
  )
}
