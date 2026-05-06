import { Button, Empty, Input, Skeleton, Table, Tag, Tooltip } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { DownloadOutlined, SearchOutlined } from '@ant-design/icons'
import { useState } from 'react'
import { useSugerencias } from '@ui/hooks/useSugerencias'
import { useViewport } from '@ui/hooks/useViewport'
import PageHeader from '@ui/components/PageHeader'
import SugerenciaCard from '@ui/components/SugerenciaCard'
import type { CategoriaSugerencia, Sugerencia } from '@api/types'

const CATEGORY_COLORS: Record<CategoriaSugerencia, string> = {
  Servicio: 'blue',
  Producto: 'cyan',
  Atención: 'gold',
  Empaque: 'magenta',
  Distribución: 'green',
}

export default function SugerenciasPage() {
  const [search, setSearch] = useState('')
  const { data, loading } = useSugerencias(search)
  const { effectiveDevice } = useViewport()
  const isCardView = effectiveDevice === 'mobile'

  const searchInput = (
    <Input
      allowClear
      size="large"
      prefix={<SearchOutlined className="text-bioh-black-50" />}
      placeholder="Buscar por nombre o contenido…"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="!w-full sm:!max-w-sm"
    />
  )

  return (
    <>
      <PageHeader
        title="Sugerencias"
        subtitle="Propuestas de mejora enviadas por médicos, pacientes y aliados."
        extra={searchInput}
      />

      <div className="px-4 py-6 md:px-8 md:py-8">
        {isCardView ? (
          <CardList data={data} loading={loading} />
        ) : (
          <DesktopTable data={data} loading={loading} />
        )}
      </div>
    </>
  )
}

function CardList({
  data,
  loading,
}: {
  data: Sugerencia[]
  loading: boolean
}) {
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
    return <Empty description="Sin sugerencias que mostrar" />
  }
  return (
    <div className="space-y-3">
      {data.map((s) => (
        <SugerenciaCard key={s.id} sugerencia={s} />
      ))}
    </div>
  )
}

function DesktopTable({
  data,
  loading,
}: {
  data: Sugerencia[]
  loading: boolean
}) {
  const columns: ColumnsType<Sugerencia> = [
    {
      title: 'No.',
      dataIndex: 'id',
      width: 80,
      sorter: (a, b) => a.id - b.id,
      render: (id) => <span className="font-text-primary font-bold">{id}</span>,
    },
    {
      title: 'Nombre',
      dataIndex: 'nombre',
      width: 220,
      sorter: (a, b) => a.nombre.localeCompare(b.nombre),
      render: (text) => (
        <span className="font-text-secondary font-medium text-bioh-black">
          {text}
        </span>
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
      title: 'Sugerencia',
      dataIndex: 'sugerencia',
      width: 360,
      ellipsis: { showTitle: false },
      render: (text: string) => (
        <Tooltip title={text} placement="topLeft">
          <span className="block truncate text-sm text-bioh-black-90">
            {text}
          </span>
        </Tooltip>
      ),
    },
    {
      title: 'Categoría',
      dataIndex: 'categoria',
      width: 150,
      render: (cat: CategoriaSugerencia) => (
        <Tag
          color={CATEGORY_COLORS[cat]}
          className="!font-text-primary !font-semibold"
        >
          {cat}
        </Tag>
      ),
      filters: (Object.keys(CATEGORY_COLORS) as CategoriaSugerencia[]).map(
        (c) => ({ text: c, value: c }),
      ),
      onFilter: (value, record) => record.categoria === value,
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
            onClick={(e) => e.preventDefault()}
          >
            Descargar
          </Button>
        </Tooltip>
      ),
    },
  ]

  return (
    <div className="overflow-hidden rounded-2xl border border-bioh-black-10 bg-white shadow-sm">
      <Table<Sugerencia>
        rowKey="id"
        columns={columns}
        dataSource={data}
        loading={loading}
        pagination={{ pageSize: 8, showSizeChanger: false }}
        scroll={{ x: 'max-content' }}
      />
    </div>
  )
}
