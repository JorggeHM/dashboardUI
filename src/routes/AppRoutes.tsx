import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute'
import AppLayout from '@ui/layouts/AppLayout'
import LoginPage from '@ui/pages/LoginPage'
import DashboardPage from '@ui/pages/DashboardPage'
import QuejasPage from '@ui/pages/QuejasPage'
import SugerenciasPage from '@ui/pages/SugerenciasPage'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/quejas" element={<QuejasPage />} />
          <Route path="/sugerencias" element={<SugerenciasPage />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}
