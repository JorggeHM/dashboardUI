import { useState } from 'react'
import { Avatar, Button } from 'antd'
import {
  DownOutlined,
  UpOutlined,
  DownloadOutlined,
} from '@ant-design/icons'
import StatusBadge from './StatusBadge'
import ProcedeBadge from './ProcedeBadge'
import type { Queja } from '@api/types'

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() ?? '')
    .join('')
}

export default function QuejaCard({ queja }: { queja: Queja }) {
  const [open, setOpen] = useState(false)
  const fechaCorta = queja.fechaIngreso.slice(0, 10)
  const horaCorta = queja.fechaIngreso.slice(11, 16)

  return (
    <article
      className={`overflow-hidden rounded-xl border bg-white shadow-sm transition ${
        open
          ? 'border-bioh-blue-30 shadow-md'
          : 'border-bioh-black-10 hover:border-bioh-blue-30 hover:shadow-md'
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
          className="!shrink-0 !bg-gradient-to-br !from-bioh-blue !to-bioh-blue-70 !font-text-primary !font-bold"
        >
          {getInitials(queja.nombreMedico)}
        </Avatar>

        <div className="min-w-0 flex-1">
          <div className="flex items-baseline justify-between gap-2">
            <span className="truncate font-text-primary text-sm font-bold text-bioh-black">
              {queja.nombreMedico}
            </span>
            <span className="shrink-0 font-text-secondary text-[11px] text-bioh-black-50">
              {fechaCorta}
            </span>
          </div>
          <div className="mt-0.5 flex items-center gap-2">
            <span className="font-text-primary text-[11px] font-semibold text-bioh-blue">
              #{queja.id}
            </span>
            <span className="text-[11px] text-bioh-black-50">·</span>
            <span className="truncate text-[11px] text-bioh-black-70">
              {queja.formaFarmaceutica}
            </span>
          </div>
          <p className="mt-1 line-clamp-1 text-xs text-bioh-black-90">
            {queja.motivo}
          </p>
          <div className="mt-2 flex items-center gap-2">
            <StatusBadge status={queja.estatus} />
            <ProcedeBadge value={queja.dictamen} />
          </div>
        </div>

        <span className="mt-1 shrink-0 text-bioh-black-50">
          {open ? <UpOutlined /> : <DownOutlined />}
        </span>
      </button>

      {open ? (
        <div className="space-y-3 border-t border-bioh-black-10 bg-bioh-black-10/40 p-4 text-sm">
          <Field label="Fecha completa" value={`${fechaCorta} · ${horaCorta}`} />
          <Field label="Forma farmacéutica" value={queja.formaFarmaceutica} />
          <div>
            <div className="font-text-primary text-xs font-semibold uppercase tracking-wider text-bioh-black-70">
              Motivo
            </div>
            <p className="mt-1 text-sm text-bioh-black-90">{queja.motivo}</p>
          </div>
          <div className="pt-1">
            <Button
              type="primary"
              icon={<DownloadOutlined />}
              size="small"
              href={queja.documentoUrl}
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

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="font-text-primary text-xs font-semibold uppercase tracking-wider text-bioh-black-70">
        {label}
      </div>
      <div className="mt-0.5 font-text-secondary text-sm text-bioh-black-90">
        {value}
      </div>
    </div>
  )
}
