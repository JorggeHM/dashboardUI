import { Button, Form, Input, message } from 'antd'
import { LockOutlined, MailOutlined } from '@ant-design/icons'
import { useNavigate, Navigate } from 'react-router-dom'
import { useAuth } from '@ui/hooks/useAuth'
import { useState } from 'react'

interface LoginForm {
  email: string
  password: string
}

export default function LoginPage() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const [submitting, setSubmitting] = useState(false)
  const [api, contextHolder] = message.useMessage()

  if (user) return <Navigate to="/dashboard" replace />

  const onFinish = async (values: LoginForm) => {
    try {
      setSubmitting(true)
      await login(values)
      api.success('Bienvenido')
      navigate('/dashboard', { replace: true })
    } catch (e) {
      api.error(e instanceof Error ? e.message : 'Error al iniciar sesión')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-bioh-blue-10 via-white to-bioh-green-10 p-6">
      {contextHolder}
      <div className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-bioh-blue/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-bioh-green/10 blur-3xl" />

      <div className="relative w-full max-w-md rounded-3xl border border-bioh-black-10 bg-white/90 p-8 shadow-xl backdrop-blur">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-bioh-blue to-bioh-blue-70 text-white shadow-md">
            <span className="font-text-primary text-2xl font-black">b</span>
          </div>
          <div>
            <h1 className="font-text-primary text-xl font-bold text-bioh-black">
              buhoUI
            </h1>
            <p className="text-xs text-bioh-black-70">Quejas y sugerencias</p>
          </div>
        </div>

        <h2 className="font-text-primary text-2xl font-bold text-bioh-black">
          Inicia sesión
        </h2>
        <p className="mt-1 mb-6 text-sm text-bioh-black-70">
          Accede al panel de administración. Cualquier credencial funciona en
          modo demo.
        </p>

        <Form<LoginForm>
          layout="vertical"
          onFinish={onFinish}
          requiredMark={false}
          initialValues={{ email: 'admin@bioh.mx', password: 'demo123' }}
        >
          <Form.Item
            label={<span className="font-text-primary font-semibold">Correo</span>}
            name="email"
            rules={[
              { required: true, message: 'Ingresa tu correo' },
              { type: 'email', message: 'Correo inválido' },
            ]}
          >
            <Input
              prefix={<MailOutlined className="text-bioh-black-50" />}
              placeholder="usuario@bioh.mx"
              size="large"
            />
          </Form.Item>

          <Form.Item
            label={<span className="font-text-primary font-semibold">Contraseña</span>}
            name="password"
            rules={[{ required: true, message: 'Ingresa tu contraseña' }]}
          >
            <Input.Password
              prefix={<LockOutlined className="text-bioh-black-50" />}
              placeholder="••••••••"
              size="large"
            />
          </Form.Item>

          <Button
            type="primary"
            htmlType="submit"
            block
            size="large"
            loading={submitting}
            className="!h-12 !rounded-xl !font-text-primary !font-bold"
          >
            Entrar
          </Button>
        </Form>

        <p className="mt-6 text-center text-xs text-bioh-black-50">
          © 2026 buhoUI · Modo demo · Sin credenciales reales
        </p>
      </div>
    </div>
  )
}
