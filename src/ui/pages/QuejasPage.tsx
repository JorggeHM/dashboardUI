import { Button, Empty, Input, Skeleton, Table, Tooltip } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { DownloadOutlined, SearchOutlined } from '@ant-design/icons'
import { useMemo, useState } from 'react'
import { useQuejas } from '@ui/hooks/useQuejas'
import { useViewport } from '@ui/hooks/useViewport'
import StatusBadge from '@ui/components/StatusBadge'
import ProcedeBadge from '@ui/components/ProcedeBadge'
import PageHeader from '@ui/components/PageHeader'
import QuejaCard from '@ui/components/QuejaCard'
import QuejaDetailView, {
  type AnalisisData,
} from '@ui/components/QuejaDetailView'
import type { Queja } from '@api/types'

export default function QuejasPage() {
  const [search, setSearch] = useState('')
  const [selectedQuejaId, setSelectedQuejaId] = useState<number | null>(null)
  const [savedAnalyses, setSavedAnalyses] = useState<
    Record<number, AnalisisData>
  >({})
  const { data, loading } = useQuejas(search)
  const { effectiveDevice } = useViewport()
  const isCardView = effectiveDevice === 'mobile'

  const displayedData = useMemo(
    () =>
      data.map((q) => {
        const saved = savedAnalyses[q.id]
        return saved
          ? { ...q, estatus: saved.estatus, dictamen: saved.dictamen }
          : q
      }),
    [data, savedAnalyses],
  )

  const selectedQueja = selectedQuejaId
    ? displayedData.find((q) => q.id === selectedQuejaId) ?? null
    : null

  const searchInput = (
    <Input
      allowClear
      size="large"
      prefix={<SearchOutlined className="text-bioh-black-50" />}
      placeholder="Buscar por nombre del médico…"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="!w-full sm:!max-w-sm"
    />
  )

  if (selectedQueja) {
    return (
      <>
        <PageHeader
          title={`Queja #${selectedQueja.id} — ${selectedQueja.nombreMedico}`}
        />
        <div className="px-4 py-6 md:px-8 md:py-8">
          <QuejaDetailView
            queja={selectedQueja}
            analisisExistente={savedAnalyses[selectedQueja.id]}
            onSave={(analisis) =>
              setSavedAnalyses((prev) => ({
                ...prev,
                [selectedQueja.id]: analisis,
              }))
            }
            onBack={() => setSelectedQuejaId(null)}
          />
        </div>
      </>
    )
  }

  return (
    <>
      <PageHeader
        title="Quejas"
        subtitle="Listado de quejas recibidas con su estatus y dictamen."
        extra={searchInput}
      />

      <div className="px-4 py-6 md:px-8 md:py-8">
        {isCardView ? (
          <CardList data={displayedData} loading={loading} />
        ) : (
          <DesktopTable
            data={displayedData}
            loading={loading}
            onRowClick={setSelectedQuejaId}
          />
        )}
      </div>
    </>
  )
}

function CardList({ data, loading }: { data: Queja[]; loading: boolean }) {
  if (loading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="rounded-xl border border-bioh-black-10 bg-white p-4"
          >
            <Skeleton active avatar paragraph={{ rows: 2 }} />
          </div>
        ))}
      </div>
    )
  }
  if (!data.length) {
    return <Empty description="Sin quejas que mostrar" />
  }
  return (
    <div className="space-y-3">
      {data.map((q) => (
        <QuejaCard key={q.id} queja={q} />
      ))}
    </div>
  )
}

function DesktopTable({
  data,
  loading,
  onRowClick,
}: {
  data: Queja[]
  loading: boolean
  onRowClick: (id: number) => void
}) {
  const columns: ColumnsType<Queja> = [
    {
      title: 'No.',
      dataIndex: 'id',
      width: 80,
      sorter: (a, b) => a.id - b.id,
      render: (id) => <span className="font-text-primary font-bold">{id}</span>,
    },
    {
      title: 'Médico',
      dataIndex: 'nombreMedico',
      sorter: (a, b) => a.nombreMedico.localeCompare(b.nombreMedico),
      render: (text) => (
        <span className="font-text-secondary font-medium text-bioh-black">
          {text}
        </span>
      ),
    },
    {
      title: 'Forma farmacéutica',
      dataIndex: 'formaFarmaceutica',
      width: 180,
      render: (text) => (
        <span className="text-xs text-bioh-black-70">{text}</span>
      ),
    },
    {
      title: 'Fecha de ingreso',
      dataIndex: 'fechaIngreso',
      width: 180,
      sorter: (a, b) => a.fechaIngreso.localeCompare(b.fechaIngreso),
      render: (text) => (
        <span className="font-text-secondary text-sm text-bioh-black-70">
          {text}
        </span>
      ),
    },
    {
      title: 'Estatus',
      dataIndex: 'estatus',
      width: 140,
      render: (estatus) => <StatusBadge status={estatus} />,
      filters: [
        { text: 'Pendiente', value: 'PENDIENTE' },
        { text: 'En proceso', value: 'EN_PROCESO' },
        { text: 'Resuelto', value: 'RESUELTO' },
      ],
      onFilter: (value, record) => record.estatus === value,
    },
    {
      title: 'Acciones',
      key: 'acciones',
      width: 140,
      render: (_, record) => (
        <Tooltip title="Descargar reporte">
          <Button
            icon={<DownloadOutlined />}
            type="primary"
            ghost
            size="small"
            href={record.documentoUrl}
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
            }}
          >
            Descargar
          </Button>
        </Tooltip>
      ),
    },
    {
      title: 'Devolución',
      dataIndex: 'dictamen',
      width: 160,
      render: (value) => <ProcedeBadge value={value} />,
      filters: [
        { text: 'Procede', value: 'PROCEDE' },
        { text: 'No procede', value: 'NO_PROCEDE' },
      ],
      onFilter: (value, record) => record.dictamen === value,
    },
  ]

  return (
    <div className="overflow-hidden rounded-2xl border border-bioh-black-10 bg-white shadow-sm">
      <Table<Queja>
        rowKey="id"
        columns={columns}
        dataSource={data}
        loading={loading}
        pagination={{ pageSize: 8, showSizeChanger: false }}
        scroll={{ x: 'max-content' }}
        onRow={(record) => ({
          onClick: () => onRowClick(record.id),
          style: { cursor: 'pointer' },
        })}
      />
    </div>
  )
}
