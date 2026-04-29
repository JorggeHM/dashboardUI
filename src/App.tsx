import { ConfigProvider } from 'antd'
import esES from 'antd/locale/es_ES'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from '@ui/context/AuthContext'
import { ViewportProvider } from '@ui/context/ViewportContext'
import { antdTheme } from '@ui/theme/antdTheme'
import AppRoutes from './routes/AppRoutes'

function App() {
  return (
    <ConfigProvider theme={antdTheme} locale={esES}>
      <BrowserRouter>
        <AuthProvider>
          <ViewportProvider>
            <AppRoutes />
          </ViewportProvider>
        </AuthProvider>
      </BrowserRouter>
    </ConfigProvider>
  )
}

export default App
