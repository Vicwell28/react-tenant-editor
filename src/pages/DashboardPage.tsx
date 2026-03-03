import { useNavigate } from 'react-router-dom'
import { useTenants } from '../hooks/useTenants'
import type { Tenant } from '../types'

function TenantCard({ tenant, onClick }: { tenant: Tenant; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="bg-white rounded-xl border border-gray-200 p-6 text-left hover:shadow-md hover:border-blue-300 transition-all group"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-lg"
            style={{ backgroundColor: tenant.theme.primaryColor }}
          >
            {tenant.name[0].toUpperCase()}
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">{tenant.name}</h3>
            <p className="text-xs text-gray-500">{tenant.subdomain}</p>
          </div>
        </div>
        <span className={`text-xs px-2 py-1 rounded-full font-medium ${tenant.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
          {tenant.status === 'active' ? 'Activo' : 'Inactivo'}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <span className="w-3 h-3 rounded-full" style={{ backgroundColor: tenant.theme.primaryColor }} />
        <span className="text-xs text-gray-500">{tenant.theme.primaryColor}</span>
      </div>
    </button>
  )
}

function SkeletonCard() {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 animate-pulse">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-gray-200" />
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 rounded w-32" />
          <div className="h-3 bg-gray-200 rounded w-24" />
        </div>
      </div>
      <div className="h-3 bg-gray-200 rounded w-20" />
    </div>
  )
}

export default function DashboardPage() {
  const { tenants, loading, error } = useTenants()
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">🏢 Panel de Administración</h1>
          <p className="text-gray-500">Selecciona un tenant para editar sus landing pages</p>
        </div>

        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 text-red-700 text-sm">
            ❌ Error al cargar tenants: {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {loading
            ? Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)
            : tenants.map((t) => (
                <TenantCard
                  key={t.id}
                  tenant={t}
                  onClick={() => navigate(`/tenants/${t.id}`)}
                />
              ))}
        </div>

        {!loading && tenants.length === 0 && !error && (
          <div className="text-center py-20 text-gray-400">
            <p className="text-5xl mb-4">🏢</p>
            <p className="text-lg font-medium">No hay tenants disponibles</p>
            <p className="text-sm mt-1">Asegúrate de que el servidor Astro esté corriendo en http://localhost:4321</p>
          </div>
        )}
      </div>
    </div>
  )
}
