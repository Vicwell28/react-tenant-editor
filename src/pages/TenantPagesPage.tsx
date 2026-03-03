import { useParams, Link, useNavigate } from 'react-router-dom'
import { useTenants } from '../hooks/useTenants'
import type { Page } from '../types'

const ASTRO_URL = import.meta.env.VITE_ASTRO_URL ?? 'http://localhost:4321'

function PageCard({ page, tenantId, subdomain }: { page: Page; tenantId: string; subdomain: string }) {
  const navigate = useNavigate()
  return (
    <button
      onClick={() => navigate(`/tenants/${tenantId}/pages/${page.id}`)}
      className="bg-white rounded-xl border border-gray-200 p-6 text-left hover:shadow-md hover:border-blue-300 transition-all group"
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="font-semibold text-gray-800 group-hover:text-blue-600 transition-colors">{page.title}</h3>
        <span className={`text-xs px-2 py-1 rounded-full font-medium ${page.isPublished ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
          {page.isPublished ? 'Publicado' : 'Borrador'}
        </span>
      </div>
      <p className="text-sm text-gray-500 mb-3">/{page.slug}</p>
      <div className="flex items-center gap-4 text-xs text-gray-400">
        <span>{page.sections?.length ?? 0} secciones</span>
        <span>Actualizado: {new Date(page.updatedAt).toLocaleDateString()}</span>
      </div>
      <div className="mt-3 flex gap-2">
        <a
          href={`${ASTRO_URL}/${page.slug}?tenant=${subdomain}`}
          target="_blank"
          rel="noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="text-xs text-blue-500 hover:text-blue-600 underline"
        >
          Ver landing page ↗
        </a>
      </div>
    </button>
  )
}

export default function TenantPagesPage() {
  const { tenantId } = useParams<{ tenantId: string }>()
  const { tenants, loading, error } = useTenants()
  const tenant = tenants.find((t) => t.id === tenantId)

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-400 text-lg">Cargando...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">❌ {error}</div>
      </div>
    )
  }

  if (!tenant) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-400">Tenant no encontrado</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="mb-2">
          <Link to="/" className="text-sm text-gray-500 hover:text-gray-700">← Volver al dashboard</Link>
        </div>
        <div className="mb-8 flex items-center gap-4">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-xl"
            style={{ backgroundColor: tenant.theme.primaryColor }}
          >
            {tenant.name[0].toUpperCase()}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{tenant.name}</h1>
            <p className="text-gray-500 text-sm">{tenant.subdomain}</p>
          </div>
          <a
            href={`${ASTRO_URL}/?tenant=${tenant.subdomain}`}
            target="_blank"
            rel="noreferrer"
            className="ml-auto px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition-colors"
          >
            Ver landing page ↗
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tenant.pages?.map((page) => (
            <PageCard key={page.id} page={page} tenantId={tenant.id} subdomain={tenant.subdomain} />
          ))}
        </div>

        {(!tenant.pages || tenant.pages.length === 0) && (
          <div className="text-center py-20 text-gray-400">
            <p className="text-5xl mb-4">📄</p>
            <p className="text-lg font-medium">No hay páginas para este tenant</p>
          </div>
        )}
      </div>
    </div>
  )
}
