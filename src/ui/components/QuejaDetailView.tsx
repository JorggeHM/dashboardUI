import { useState } from 'react'
import {
  Button,
  Card,
  Input,
  Radio,
  Segmented,
  Select,
  Space,
  Tag,
  Upload,
  message,
} from 'antd'
import type { UploadFile } from 'antd'
import {
  ArrowLeftOutlined,
  CloseOutlined,
  FileExcelOutlined,
  PlusOutlined,
  SaveOutlined,
} from '@ant-design/icons'
import type { Dictamen, EstatusQueja, Queja } from '@api/types'
import StatusBadge from '@ui/components/StatusBadge'

export type MetodologiaTipo = '5_PORQUES' | 'ISHIKAWA'

export interface CincoPorques {
  porque1: string
  porque2: string
  porque3: string
  porque4: string
  porque5: string
}

export const ISHIKAWA_CATEGORIAS = [
  'Mano de obra',
  'Método',
  'Maquinaria',
  'Material',
  'Medición',
  'Medio ambiente',
] as const

export type IshikawaCategoria = (typeof ISHIKAWA_CATEGORIAS)[number]

export type Ishikawa = Record<IshikawaCategoria, string[]>

export interface ImagenAdjunta {
  id: string
  nombre: string
  url: string
  tipo: string
}

export interface AnalisisData {
  metodologiaActiva: MetodologiaTipo
  cincoPorques: CincoPorques
  ishikawa: Ishikawa
  notas: string
  imagenes: ImagenAdjunta[]
  estatus: EstatusQueja
  dictamen: Dictamen
}

interface Props {
  queja: Queja
  analisisExistente?: AnalisisData
  onSave: (analisis: AnalisisData) => void
  onBack: () => void
}

const empty5Porques = (): CincoPorques => ({
  porque1: '',
  porque2: '',
  porque3: '',
  porque4: '',
  porque5: '',
})

const emptyIshikawa = (): Ishikawa => ({
  'Mano de obra': [],
  Método: [],
  Maquinaria: [],
  Material: [],
  Medición: [],
  'Medio ambiente': [],
})

export default function QuejaDetailView({
  queja,
  analisisExistente,
  onSave,
  onBack,
}: Props) {
  const [metodologiaActiva, setMetodologiaActiva] = useState<MetodologiaTipo>(
    analisisExistente?.metodologiaActiva ?? '5_PORQUES',
  )
  const [cincoPorques, setCincoPorques] = useState<CincoPorques>(
    analisisExistente?.cincoPorques ?? empty5Porques(),
  )
  const [ishikawa, setIshikawa] = useState<Ishikawa>(
    analisisExistente?.ishikawa ?? emptyIshikawa(),
  )
  const [notas, setNotas] = useState<string>(analisisExistente?.notas ?? '')
  const [imagenes, setImagenes] = useState<ImagenAdjunta[]>(
    analisisExistente?.imagenes ?? [],
  )
  const [estatus, setEstatus] = useState<EstatusQueja>(
    analisisExistente?.estatus ?? queja.estatus,
  )
  const [dictamen, setDictamen] = useState<Dictamen>(
    analisisExistente?.dictamen ?? queja.dictamen,
  )

  const fileList: UploadFile[] = imagenes.map((img) => ({
    uid: img.id,
    name: img.nombre,
    url: img.url,
    status: 'done',
    thumbUrl: img.url,
  }))

  const handleSave = () => {
    onSave({
      metodologiaActiva,
      cincoPorques,
      ishikawa,
      notas,
      imagenes,
      estatus,
      dictamen,
    })
    message.success('Dictamen guardado')
    onBack()
  }

  const handleExportExcel = () => {
    exportarQuejaXls({
      queja,
      estatus,
      dictamen,
      metodologiaActiva,
      cincoPorques,
      ishikawa,
      notas,
      imagenes,
    })
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Button icon={<ArrowLeftOutlined />} onClick={onBack}>
          Volver al listado
        </Button>
        <Button
          icon={<FileExcelOutlined />}
          onClick={handleExportExcel}
          className="!border-bioh-green !text-bioh-green hover:!bg-bioh-green/5"
        >
          Exportar a Excel
        </Button>
      </div>

      <Card size="small" className="!bg-bioh-black-10/40">
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 md:grid-cols-4">
          <InfoCell label="Queja" value={`#${queja.id}`} />
          <InfoCell label="Médico" value={queja.nombreMedico} />
          <InfoCell label="Forma farmacéutica" value={queja.formaFarmaceutica} />
          <InfoCell label="Fecha de ingreso" value={queja.fechaIngreso} />
        </div>
        <div className="mt-2 flex items-start gap-2 border-t border-bioh-black-10 pt-2">
          <span className="shrink-0 text-xs uppercase tracking-wide text-bioh-black-50">
            Motivo:
          </span>
          <span className="text-sm text-bioh-black">{queja.motivo}</span>
          <span className="ml-auto shrink-0">
            <StatusBadge status={estatus} />
          </span>
        </div>
      </Card>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        <Card
          size="small"
          className="lg:col-span-2"
          title={
            <span className="text-sm font-semibold">
              Análisis de causa raíz
            </span>
          }
          extra={
            <Segmented
              size="small"
              value={metodologiaActiva}
              onChange={(v) => setMetodologiaActiva(v as MetodologiaTipo)}
              options={[
                { label: '5 Porqués', value: '5_PORQUES' },
                { label: 'Ishikawa', value: 'ISHIKAWA' },
              ]}
            />
          }
        >
          {metodologiaActiva === '5_PORQUES' ? (
            <CincoPorquesForm value={cincoPorques} onChange={setCincoPorques} />
          ) : (
            <IshikawaForm value={ishikawa} onChange={setIshikawa} />
          )}
        </Card>

        <div className="space-y-3">
          <Card
            size="small"
            title={<span className="text-sm font-semibold">Notas</span>}
          >
            <Input.TextArea
              rows={4}
              value={notas}
              onChange={(e) => setNotas(e.target.value)}
              placeholder="Hallazgos, evidencias, información relevante…"
            />
          </Card>

          <Card
            size="small"
            title={
              <span className="text-sm font-semibold">
                Evidencia ({imagenes.length})
              </span>
            }
          >
            <Upload
              accept="image/jpeg,image/png,image/webp,image/jpg"
              multiple
              listType="picture-card"
              fileList={fileList}
              beforeUpload={(file) => {
                const url = URL.createObjectURL(file)
                const nuevo: ImagenAdjunta = {
                  id: `${file.uid}-${Date.now()}`,
                  nombre: file.name,
                  url,
                  tipo: file.type,
                }
                setImagenes((prev) => [...prev, nuevo])
                return false
              }}
              onRemove={(file) => {
                setImagenes((prev) => {
                  const target = prev.find((img) => img.id === file.uid)
                  if (target) URL.revokeObjectURL(target.url)
                  return prev.filter((img) => img.id !== file.uid)
                })
                return true
              }}
            >
              <div>
                <PlusOutlined />
                <div style={{ marginTop: 4, fontSize: 12 }}>Subir</div>
              </div>
            </Upload>
            <p className="mt-1 text-xs text-bioh-black-50">
              JPG, PNG, WebP. Sin límite de cantidad.
            </p>
          </Card>
        </div>
      </div>

      <Card
        size="small"
        title={<span className="text-sm font-semibold">Resolución</span>}
      >
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-wrap items-end gap-6">
            <div className="min-w-40">
              <label className="mb-1 block text-xs font-medium text-bioh-black-70">
                Estatus de la queja
              </label>
              <Select
                value={estatus}
                onChange={setEstatus}
                className="!w-44"
                options={[
                  { value: 'PENDIENTE', label: 'Pendiente' },
                  { value: 'EN_PROCESO', label: 'En proceso' },
                  { value: 'RESUELTO', label: 'Resuelto' },
                ]}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-bioh-black-70">
                Dictamen final
              </label>
              <Radio.Group
                value={dictamen}
                onChange={(e) => setDictamen(e.target.value)}
              >
                <Radio.Button value="PROCEDE">Procede</Radio.Button>
                <Radio.Button value="NO_PROCEDE">No procede</Radio.Button>
              </Radio.Group>
            </div>
          </div>
          <Space>
            <Button onClick={onBack}>Cancelar</Button>
            <Button
              type="primary"
              icon={<SaveOutlined />}
              onClick={handleSave}
            >
              Guardar dictamen
            </Button>
          </Space>
        </div>
      </Card>
    </div>
  )
}

function InfoCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <div className="text-[10px] uppercase tracking-wide text-bioh-black-50">
        {label}
      </div>
      <div className="truncate text-sm font-medium text-bioh-black">
        {value}
      </div>
    </div>
  )
}

function CincoPorquesForm({
  value,
  onChange,
}: {
  value: CincoPorques
  onChange: (v: CincoPorques) => void
}) {
  const niveles: { key: keyof CincoPorques; label: string }[] = [
    { key: 'porque1', label: '1er Por qué' },
    { key: 'porque2', label: '2do Por qué' },
    { key: 'porque3', label: '3er Por qué' },
    { key: 'porque4', label: '4to Por qué' },
    { key: 'porque5', label: '5to Por qué (causa raíz)' },
  ]
  return (
    <div className="space-y-2">
      {niveles.map((n) => (
        <div key={n.key}>
          <label className="mb-0.5 block text-xs font-medium text-bioh-black-70">
            {n.label}
          </label>
          <Input.TextArea
            rows={2}
            value={value[n.key]}
            onChange={(e) => onChange({ ...value, [n.key]: e.target.value })}
            placeholder="¿Por qué ocurrió...?"
          />
        </div>
      ))}
    </div>
  )
}

function IshikawaForm({
  value,
  onChange,
}: {
  value: Ishikawa
  onChange: (v: Ishikawa) => void
}) {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-3">
      {ISHIKAWA_CATEGORIAS.map((cat) => (
        <IshikawaCategoryCard
          key={cat}
          categoria={cat}
          causas={value[cat]}
          onChange={(causas) => onChange({ ...value, [cat]: causas })}
        />
      ))}
    </div>
  )
}

function IshikawaCategoryCard({
  categoria,
  causas,
  onChange,
}: {
  categoria: IshikawaCategoria
  causas: string[]
  onChange: (causas: string[]) => void
}) {
  const [draft, setDraft] = useState('')
  const add = () => {
    const t = draft.trim()
    if (!t) return
    onChange([...causas, t])
    setDraft('')
  }
  const remove = (i: number) => {
    onChange(causas.filter((_, idx) => idx !== i))
  }
  return (
    <div className="rounded-md border border-bioh-black-10 p-2">
      <div className="mb-1 font-text-primary text-xs font-semibold text-bioh-blue">
        {categoria}
      </div>
      <Space.Compact className="!w-full">
        <Input
          size="small"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onPressEnter={add}
          placeholder="Agregar causa…"
        />
        <Button
          size="small"
          type="primary"
          icon={<PlusOutlined />}
          onClick={add}
        />
      </Space.Compact>
      <div className="mt-2 flex flex-wrap gap-1">
        {causas.length === 0 ? (
          <span className="text-[11px] text-bioh-black-50">Sin causas</span>
        ) : (
          causas.map((c, i) => (
            <Tag
              key={`${c}-${i}`}
              closable
              closeIcon={<CloseOutlined />}
              onClose={(e) => {
                e.preventDefault()
                remove(i)
              }}
              className="!whitespace-normal"
            >
              {c}
            </Tag>
          ))
        )}
      </div>
    </div>
  )
}

function exportarQuejaXls(args: {
  queja: Queja
  estatus: EstatusQueja
  dictamen: Dictamen
  metodologiaActiva: MetodologiaTipo
  cincoPorques: CincoPorques
  ishikawa: Ishikawa
  notas: string
  imagenes: ImagenAdjunta[]
}) {
  const {
    queja,
    estatus,
    dictamen,
    metodologiaActiva,
    cincoPorques,
    ishikawa,
    notas,
    imagenes,
  } = args

  const escape = (v: string) =>
    v.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

  const fila = (campo: string, valor: string) =>
    `<tr><td><b>${escape(campo)}</b></td><td>${escape(valor)}</td></tr>`

  const seccion = (titulo: string) =>
    `<tr><td colspan="2" style="background:#0071B3;color:#fff;font-weight:bold;">${escape(titulo)}</td></tr>`

  const filas: string[] = [
    seccion('Datos de la queja'),
    fila('No.', String(queja.id)),
    fila('Médico', queja.nombreMedico),
    fila('Fecha de ingreso', queja.fechaIngreso),
    fila('Forma farmacéutica', queja.formaFarmaceutica),
    fila('Motivo', queja.motivo),
    seccion('Resolución'),
    fila('Estatus', estatus),
    fila('Dictamen', dictamen),
    seccion(
      `Análisis (metodología activa: ${
        metodologiaActiva === '5_PORQUES' ? '5 Porqués' : 'Ishikawa'
      })`,
    ),
    fila('1er Por qué', cincoPorques.porque1),
    fila('2do Por qué', cincoPorques.porque2),
    fila('3er Por qué', cincoPorques.porque3),
    fila('4to Por qué', cincoPorques.porque4),
    fila('5to Por qué (causa raíz)', cincoPorques.porque5),
    ...ISHIKAWA_CATEGORIAS.map((cat) =>
      fila(`Ishikawa — ${cat}`, ishikawa[cat].join(' | ')),
    ),
    seccion('Notas'),
    fila('Notas', notas),
    seccion('Evidencia'),
    fila('Imágenes adjuntas', String(imagenes.length)),
    ...imagenes.map((img, i) => fila(`Imagen ${i + 1}`, img.nombre)),
  ]

  const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"></head><body>
    <table border="1" cellspacing="0" cellpadding="4">
      <thead><tr><th>Campo</th><th>Valor</th></tr></thead>
      <tbody>${filas.join('')}</tbody>
    </table>
  </body></html>`

  const blob = new Blob(['﻿', html], {
    type: 'application/vnd.ms-excel;charset=utf-8',
  })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `queja-${queja.id}.xls`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
