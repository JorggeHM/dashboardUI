import { Bar, Column } from '@ant-design/plots'
import type { ChartSlice } from '@api/types'

interface BarChartCardProps {
  title: string
  subtitle?: string
  data: ChartSlice[]
  color?: string
  palette?: string[]
  maxItems?: number
  orientation?: 'horizontal' | 'vertical'
}

const DEFAULT_PALETTE = [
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

export default function BarChartCard({
  title,
  subtitle,
  data,
  color = '#0071B3',
  palette,
  maxItems,
  orientation = 'horizontal',
}: BarChartCardProps) {
  const sorted = [...data].sort((a, b) => b.value - a.value)
  const visible = maxItems ? sorted.slice(0, maxItems) : sorted
  const isVertical = orientation === 'vertical'
  const useMultiColor = !!palette

  const baseConfig = {
    data: visible,
    autoFit: true,
    label: {
      text: 'value',
      style: {
        fontWeight: 600,
        fontFamily: 'Montserrat, sans-serif',
        fill: '#231F20',
      },
    },
    tooltip: {
      title: 'name',
      items: [{ field: 'value', name: 'Cantidad' }],
    },
    interaction: { elementHighlight: { background: true } },
    legend: useMultiColor ? false : (false as const),
  }

  const colorConfig = useMultiColor
    ? {
        colorField: 'name',
        scale: { color: { range: palette ?? DEFAULT_PALETTE } },
      }
    : { style: { fill: color, radius: 4 } }

  const horizontalConfig = {
    ...baseConfig,
    ...colorConfig,
    xField: 'value',
    yField: 'name',
    height: Math.max(260, visible.length * 32),
    label: {
      ...baseConfig.label,
      position: 'right' as const,
    },
    axis: {
      y: {
        labelFormatter: (v: string) =>
          v.length > 32 ? v.slice(0, 29) + '…' : v,
      },
      x: {
        labelFormatter: (v: number) => `${v}`,
      },
    },
  }

  const verticalConfig = {
    ...baseConfig,
    ...colorConfig,
    xField: 'name',
    yField: 'value',
    height: 320,
    label: {
      ...baseConfig.label,
      position: 'top' as const,
    },
    axis: {
      x: {
        labelFormatter: (v: string) =>
          v.length > 14 ? v.slice(0, 12) + '…' : v,
        labelTransform: 'rotate(-35)',
        labelAutoHide: false,
        labelAutoRotate: false,
      },
      y: {
        labelFormatter: (v: number) => `${v}`,
      },
    },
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
          {visible.length}
          {maxItems && sorted.length > maxItems
            ? ` de ${sorted.length}`
            : ''}
        </span>
      </div>
      {isVertical ? <Column {...verticalConfig} /> : <Bar {...horizontalConfig} />}
    </div>
  )
}
