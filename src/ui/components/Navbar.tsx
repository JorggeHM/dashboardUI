import { Avatar, Dropdown, Button, Tooltip } from 'antd'
import {
  LogoutOutlined,
  DownOutlined,
  UserOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@ui/hooks/useAuth'
import { useViewport } from '@ui/hooks/useViewport'

export default function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const { sidebarOpen, toggleSidebar } = useViewport()

  const handleLogout = async () => {
    await logout()
    navigate('/login', { replace: true })
  }

  return (
    <header className="  sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-bioh-black-10 bg-white px-3 sm:px-4 md:px-6">
      {/* Izquierda: toggle sidebar + brand */}
      <div className="  flex shrink-0 items-center gap-2 md:gap-3">
        {user ? (
          <Tooltip className='bg-amber-500' title={sidebarOpen ? 'Minimizar barra lateral' : 'Expandir barra lateral'}>
            <button
              type="button"
              onClick={toggleSidebar}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-bioh-black-70 transition hover:bg-bioh-black-10 hover:text-bioh-blue"
              aria-label="Alternar barra lateral"
            >
              {sidebarOpen ? <MenuFoldOutlined /> : <MenuUnfoldOutlined />}
            </button>
          </Tooltip>
        ) : null}

        <div className=" flex items-center gap-2 md:gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-bioh-blue to-bioh-blue-70 text-white shadow-sm">
            <span className="font-text-primary text-lg font-black">b</span>
          </div>
          <div className="hidden sm:block">
            <div className="font-text-primary text-sm font-bold tracking-tight text-bioh-black">
              buhoUI
            </div>
            <div className="text-[11px] text-bioh-black-50">
              Quejas & Sugerencias
            </div>
          </div>
        </div>
      </div>

      {/* Derecha: usuario */}
      <div className="ml-auto flex shrink-0 items-center gap-2">
        {user ? (
          <Dropdown
            trigger={['click']}
            placement="bottomRight"
            menu={{
              items: [
                {
                  key: 'logout',
                  icon: <LogoutOutlined />,
                  label: 'Cerrar sesión',
                  danger: true,
                  onClick: handleLogout,
                },
              ],
            }}
          >
            <button
              className="flex items-center gap-2 rounded-xl border border-transparent px-2 py-1.5 transition hover:border-bioh-black-10 hover:bg-bioh-black-10/60 sm:gap-3 sm:px-3"
              type="button"
            >
              <Avatar
                src={user.avatarUrl}
                icon={<UserOutlined />}
                size={36}
                className="!bg-bioh-blue"
              />
              <div className="hidden text-left lg:block">
                <div className="font-text-primary text-sm font-semibold leading-tight text-bioh-black">
                  {user.nombre}
                </div>
                <div className="text-[11px] leading-tight text-bioh-black-70">
                  {user.rol}
                </div>
              </div>
              <DownOutlined className="hidden text-xs text-bioh-black-50 lg:inline" />
            </button>
          </Dropdown>
        ) : (
          <Button type="primary" onClick={() => navigate('/login')}>
            Iniciar sesión
          </Button>
        )}
      </div>
    </header>
  )
}
