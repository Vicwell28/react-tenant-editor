import { Link, useNavigate } from 'react-router-dom'
import type { Tenant } from '../../types'

interface SidebarProps {
  tenants?: Tenant[]
  activeTenantId?: string
}

export default function Sidebar({ tenants = [], activeTenantId }: SidebarProps) {
  const navigate = useNavigate()
  return (
    <div className="flex flex-col h-full">
      <div className="px-4 py-5 border-b border-gray-100">
        <Link to="/" className="flex items-center gap-2">
          <span className="text-2xl">🏢</span>
          <span className="font-bold text-gray-800 text-sm">Tenant Editor</span>
        </Link>
      </div>
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-2">Tenants</p>
        {tenants.map((t) => (
          <button
            key={t.id}
            onClick={() => navigate(`/tenants/${t.id}`)}
            className={`w-full text-left flex items-center gap-3 px-3 py-2 rounded-lg mb-1 text-sm transition-colors ${
              activeTenantId === t.id ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-700 hover:bg-gray-50'
            }`}
          >
            <span
              className="w-3 h-3 rounded-full shrink-0"
              style={{ backgroundColor: t.theme.primaryColor }}
            />
            <span className="truncate">{t.name}</span>
          </button>
        ))}
      </nav>
      <div className="px-4 py-4 border-t border-gray-100">
        <p className="text-xs text-gray-400">React Tenant Editor v1.0</p>
      </div>
    </div>
  )
}
