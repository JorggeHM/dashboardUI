import {
  ClockCircleOutlined,
  CheckCircleOutlined,
  FileTextOutlined,
  RiseOutlined,
} from '@ant-design/icons'
import { Skeleton } from 'antd'
import KpiCard from '@ui/components/KpiCard'
import ChartCard, { DEFAULT_PALETTE } from '@ui/components/ChartCard'
import BarChartCard from '@ui/components/BarChartCard'
import PageHeader from '@ui/components/PageHeader'
import { useStats } from '@ui/hooks/useStats'
import { useAuth } from '@ui/hooks/useAuth'

function formatHoras(totalHoras: number): string {
  const h = Math.floor(totalHoras)
  const m = Math.round((totalHoras - h) * 60)
  return `${h}h ${m}m`
}

export default function DashboardPage() {
  const { data, loading } = useStats()
  const { user } = useAuth()

  return (
    <>
      <PageHeader
        greeting={
          user
            ? `Hola, ${user.nombre.split(' ')[0]} 👋`
            : undefined
        }
        title="Estadísticas generales"
        subtitle="Vista global de quejas, dictámenes y devoluciones del periodo actual."
      />

      <div className="space-y-6 px-6 py-6 md:px-8 md:py-8">
        {loading || !data ? (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="rounded-2xl border border-bioh-black-10 bg-white p-5"
              >
                <Skeleton active paragraph={{ rows: 2 }} />
              </div>
            ))}
          </div>
        ) : (
          <>
            <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              <KpiCard
                label="Total de quejas"
                value={data.totalQuejas}
                hint="acumulado del periodo"
                icon={<FileTextOutlined />}
                accent="blue"
              />
              <KpiCard
                label="Tiempo promedio resolución"
                value={formatHoras(data.tiempoPromedioResolucionHoras)}
                hint="del registro al cierre"
                icon={<ClockCircleOutlined />}
                accent="orange"
              />
              <KpiCard
                label="% Procede"
                value={`${data.porcentajeProcede}%`}
                hint="quejas con dictamen procedente"
                icon={<RiseOutlined />}
                accent="green"
              />
              <KpiCard
                label="Resueltas este mes"
                value={data.resueltasMes}
                hint="cerradas en últimos 30 días"
                icon={<CheckCircleOutlined />}
                accent="blue"
              />
            </section>

            <section className="grid gap-5 lg:grid-cols-2">
              <ChartCard
                title="Dictamen"
                subtitle="Procedencia de las quejas registradas"
                data={data.dictamen}
                palette={['#0071B3', '#F26424']}
              />
              <ChartCard
                title="Forma farmacéutica"
                subtitle="Tipo de producto involucrado"
                data={data.formaFarmaceutica}
              />
              <ChartCard
                title="Devoluciones"
                subtitle="Resolución de la devolución asociada"
                data={data.devoluciones}
                palette={['#05B89B', '#F26424']}
              />
              <BarChartCard
                title="Departamento con más quejas"
                subtitle="Ranking por origen del reportante"
                data={data.departamentos}
                palette={DEFAULT_PALETTE}
              />
              <div className="lg:col-span-2">
                <BarChartCard
                  title="Motivo de la queja"
                  subtitle="Razones principales reportadas"
                  data={data.motivo}
                  palette={DEFAULT_PALETTE}
                  maxItems={10}
                  orientation="vertical"
                />
              </div>
            </section>
          </>
        )}
      </div>
    </>
  )
}
