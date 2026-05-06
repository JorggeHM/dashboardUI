import { Pie } from '@ant-design/plots'
import type { ChartSlice } from '@api/types'

interface ChartCardProps {
  title: string
  subtitle?: string
  data: ChartSlice[]
  palette?: string[]
}

export const DEFAULT_PALETTE = [
  '#0071B3',
  '#05B89B',
  '#F26424',
  '#2F92C8',
  '#5EC3AC',
  '#F58348',
  '#A6C6E4',
  '#8AD0BF',
  '#FCCDAE',
  '#72A9D5',
]

export default function ChartCard({
  title,
  subtitle,
  data,
  palette = DEFAULT_PALETTE,
}: ChartCardProps) {
  const config = {
    data,
    angleField: 'value',
    colorField: 'name',
    radius: 0.95,
    innerRadius: 0.6,
    height: 260,
    legend: {
      color: {
        position: 'right' as const,
        layout: { justifyContent: 'center' },
        itemMarker: 'circle' as const,
      },
    },
    label: {
      text: 'value',
      style: {
        fontWeight: 600,
        fontFamily: 'Montserrat, sans-serif',
        fill: '#231F20',
      },
    },
    scale: { color: { range: palette } },
    tooltip: {
      title: 'name',
      items: [{ field: 'value', name: 'Cantidad' }],
    },
    interaction: { elementHighlight: { background: true } },
    style: { stroke: '#fff', lineWidth: 2 },
  }

  return (
    <div className="rounded-2xl border border-bioh-black-10 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-baseline justify-between">
        <div>
          <h3 className="font-text-primary text-base font-bold text-bioh-black">
            {title}
          </h3>
          {subtitle ? (
            <p className="text-xs text-bioh-black-50">{subtitle}</p>
          ) : null}
        </div>
        <span className="rounded-full bg-bioh-blue-10 px-3 py-1 font-text-primary text-[11px] font-semibold uppercase tracking-wider text-bioh-blue">
          {data.length} segmentos
        </span>
      </div>
      <Pie {...config} />
    </div>
  )
}
