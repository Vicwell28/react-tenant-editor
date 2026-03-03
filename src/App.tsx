import { BrowserRouter, Routes, Route } from 'react-router-dom'
import DashboardPage from './pages/DashboardPage'
import TenantPagesPage from './pages/TenantPagesPage'
import PageEditorPage from './pages/PageEditorPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/tenants/:tenantId" element={<TenantPagesPage />} />
        <Route path="/tenants/:tenantId/pages/:pageId" element={<PageEditorPage />} />
      </Routes>
    </BrowserRouter>
  )
}
