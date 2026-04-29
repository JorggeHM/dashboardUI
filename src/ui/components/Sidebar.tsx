import { Drawer, Menu } from 'antd'
import { useLocation, useNavigate } from 'react-router-dom'
import {
  PieChartOutlined,
  FileTextOutlined,
  BulbOutlined,
} from '@ant-design/icons'
import { useViewport } from '@ui/hooks/useViewport'

const items = [
  { key: '/dashboard', icon: <PieChartOutlined />, label: 'Estadísticas' },
  { key: '/quejas', icon: <FileTextOutlined />, label: 'Quejas' },
  { key: '/sugerencias', icon: <BulbOutlined />, label: 'Sugerencias' },
]

function SidebarBody({
  collapsed = false,
  onNavigate,
}: {
  collapsed?: boolean
  onNavigate?: () => void
}) {
  const navigate = useNavigate()
  const location = useLocation()
  const selectedKey =
    items.find((it) => location.pathname.startsWith(it.key))?.key ??
    '/dashboard'

  return (
    <div className="flex h-full flex-col pt-4">
      {!collapsed && (
        <div className="px-6 pb-3 font-text-primary text-xs font-semibold uppercase tracking-wider text-bioh-black-50">
          Navegación
        </div>
      )}
      <Menu
        mode="inline"
        inlineCollapsed={collapsed}
        selectedKeys={[selectedKey]}
        items={items}
        onClick={({ key }) => {
          navigate(key)
          onNavigate?.()
        }}
        className="!border-r-0 !bg-transparent"
        style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 500 }}
      />
      {!collapsed && (
        <div className="mt-auto px-6 pb-6 text-xs text-bioh-black-50">
          <div className="rounded-xl bg-bioh-blue-10 p-4 text-bioh-blue">
            <div className="font-text-primary font-semibold">¿Necesitas ayuda?</div>
            <div className="mt-1 text-[11px] leading-snug text-bioh-black-70">
              Contacta al equipo de farmacovigilancia para soporte sobre quejas o
              sugerencias.
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function Sidebar() {
  const { effectiveDevice, sidebarOpen, setSidebarOpen } = useViewport()

  // En móvil real, el sidebar es un Drawer controlado por sidebarOpen.
  if (effectiveDevice === 'mobile') {
    return (
      <Drawer
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        placement="left"
        width={260}
        styles={{ body: { padding: 0 } }}
        title={null}
        closable={false}
      >
        <SidebarBody onNavigate={() => setSidebarOpen(false)} />
      </Drawer>
    )
  }

  // Tablet/desktop: expandido (240px) o rail con solo iconos (72px).
  // Sticky bajo el navbar para que siempre llegue hasta abajo del viewport.
  return (
    <aside
      className={`sticky top-16 h-[calc(100vh-64px)] shrink-0 self-start border-r border-bioh-black-10 bg-white transition-[width] duration-200 ease-out ${
        sidebarOpen ? 'w-60' : 'w-[72px]'
      }`}
    >
      <SidebarBody collapsed={!sidebarOpen} />
    </aside>
  )
}
