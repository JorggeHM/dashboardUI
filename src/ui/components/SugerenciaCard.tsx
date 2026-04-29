import { useState } from 'react'
import { Avatar, Button, Tag } from 'antd'
import {
  DownOutlined,
  UpOutlined,
  DownloadOutlined,
} from '@ant-design/icons'
import type { CategoriaSugerencia, Sugerencia } from '@api/types'

const CATEGORY_COLORS: Record<CategoriaSugerencia, string> = {
  Servicio: 'blue',
  Producto: 'cyan',
  Atención: 'gold',
  Empaque: 'magenta',
  Distribución: 'green',
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() ?? '')
    .join('')
}

export default function SugerenciaCard({
  sugerencia,
}: {
  sugerencia: Sugerencia
}) {
  const [open, setOpen] = useState(false)
  const fechaCorta = sugerencia.fechaIngreso.slice(0, 10)
  const horaCorta = sugerencia.fechaIngreso.slice(11, 16)

  return (
    <article
      className={`overflow-hidden rounded-xl border bg-white shadow-sm transition ${
        open
          ? 'border-bioh-green-30 shadow-md'
          : 'border-bioh-black-10 hover:border-bioh-green-30 hover:shadow-md'
      }`}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-start gap-3 p-3 text-left sm:p-4"
        aria-expanded={open}
      >
        <Avatar
          size={40}
          className="!shrink-0 !bg-gradient-to-br !from-bioh-green !to-bioh-green-80 !font-text-primary !font-bold"
        >
          {getInitials(sugerencia.nombre)}
        </Avatar>

        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <span className="truncate font-text-primary text-sm font-bold text-bioh-black">
              {sugerencia.nombre}
            </span>
            <span className="shrink-0 font-text-secondary text-[11px] text-bioh-black-50">
              {fechaCorta}
            </span>
          </div>
          <div className="mt-0.5 flex items-center gap-2">
            <span className="font-text-primary text-[11px] font-semibold text-bioh-green">
              #{sugerencia.id}
            </span>
            <Tag
              color={CATEGORY_COLORS[sugerencia.categoria]}
              className="!m-0 !font-text-primary !text-[10px] !font-semibold"
            >
              {sugerencia.categoria}
            </Tag>
          </div>
          <p className="mt-1 line-clamp-2 text-xs text-bioh-black-90">
            {sugerencia.sugerencia}
          </p>
        </div>

        <span className="mt-1 shrink-0 text-bioh-black-50">
          {open ? <UpOutlined /> : <DownOutlined />}
        </span>
      </button>

      {open ? (
        <div className="space-y-3 border-t border-bioh-black-10 bg-bioh-black-10/40 p-4 text-sm">
          <div>
            <div className="font-text-primary text-xs font-semibold uppercase tracking-wider text-bioh-black-70">
              Sugerencia completa
            </div>
            <p className="mt-1 text-sm text-bioh-black-90">
              {sugerencia.sugerencia}
            </p>
          </div>
          <div>
            <div className="font-text-primary text-xs font-semibold uppercase tracking-wider text-bioh-black-70">
              Fecha completa
            </div>
            <div className="mt-0.5 font-text-secondary text-sm text-bioh-black-90">
              {fechaCorta} · {horaCorta}
            </div>
          </div>
          <div className="pt-1">
            <Button
              type="primary"
              icon={<DownloadOutlined />}
              size="small"
              href={sugerencia.documentoUrl}
              onClick={(e) => e.preventDefault()}
            >
              Descargar reporte
            </Button>
          </div>
        </div>
      ) : null}
    </article>
  )
}
