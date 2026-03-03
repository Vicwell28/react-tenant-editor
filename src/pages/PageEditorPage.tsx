import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { usePage } from '../hooks/usePage'
import { useTenants } from '../hooks/useTenants'
import { useAutoSave } from '../hooks/useAutoSave'
import SectionList from '../components/sections/SectionList'
import SectionEditorResolver from '../components/editors/SectionEditorResolver'
import PreviewFrame from '../components/preview/PreviewFrame'
import DeviceToggle, { type DeviceType } from '../components/preview/DeviceToggle'
import SaveStatus from '../components/common/SaveStatus'
import type { SectionContent } from '../types'

export default function PageEditorPage() {
  const { tenantId, pageId } = useParams<{ tenantId: string; pageId: string }>()
  const { page, setPage, loading, error } = usePage(pageId ?? '')
  const { tenants } = useTenants()
  const tenant = tenants.find((t) => t.id === tenantId)

  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(null)
  const [device, setDevice] = useState<DeviceType>('desktop')
  const [refreshKey, setRefreshKey] = useState(0)

  const selectedSection = page?.sections.find((s) => s.id === selectedSectionId) ?? null
  const [editingContent, setEditingContent] = useState<SectionContent | null>(null)

  const { status: saveStatus, lastSaved } = useAutoSave(
    pageId ?? '',
    selectedSectionId ?? '',
    editingContent,
    2000,
  )

  const handleSelectSection = (sectionId: string) => {
    const section = page?.sections.find((s) => s.id === sectionId)
    if (section) {
      setSelectedSectionId(sectionId)
      setEditingContent(section.content)
    }
  }

  const handleContentChange = (content: SectionContent) => {
    setEditingContent(content)
    if (!page || !selectedSectionId) return
    setPage({
      ...page,
      sections: page.sections.map((s) =>
        s.id === selectedSectionId ? { ...s, content } : s,
      ),
    })
  }

  const handleToggleVisibility = (sectionId: string) => {
    if (!page) return
    setPage({
      ...page,
      sections: page.sections.map((s) =>
        s.id === sectionId ? { ...s, visible: !s.visible } : s,
      ),
    })
  }

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50">
        <div className="text-gray-400 text-lg">Cargando página...</div>
      </div>
    )
  }

  if (error || !page) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-red-700 text-center max-w-md">
          <p className="text-xl mb-2">❌</p>
          <p>{error ?? 'Página no encontrada'}</p>
          <Link to={`/tenants/${tenantId}`} className="mt-4 inline-block text-sm text-blue-600 hover:underline">
            ← Volver
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-gray-100">
      {/* TOP BAR */}
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between shrink-0 shadow-sm">
        <div className="flex items-center gap-3">
          <Link to={`/tenants/${tenantId}`} className="text-gray-500 hover:text-gray-700 text-sm flex items-center gap-1">
            ← Volver
          </Link>
          <span className="text-gray-300">|</span>
          <div>
            <span className="text-sm font-semibold text-gray-800">
              {tenant?.name ?? tenantId} <span className="text-gray-400 font-normal">›</span> {page.title}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <DeviceToggle current={device} onChange={setDevice} />
          <button
            onClick={() => setRefreshKey((k) => k + 1)}
            className="p-2 text-gray-500 hover:text-blue-500 rounded-lg hover:bg-gray-100 transition-colors text-sm"
            title="Refrescar preview"
          >
            🔄
          </button>
          <SaveStatus status={saveStatus} lastSaved={lastSaved} />
        </div>
      </header>

      {/* MAIN AREA */}
      <div className="flex flex-1 overflow-hidden">
        {/* SECTIONS LIST */}
        <aside className="w-72 bg-white border-r border-gray-200 overflow-y-auto shrink-0">
          <SectionList
            sections={page.sections}
            selectedId={selectedSectionId ?? undefined}
            onSelect={handleSelectSection}
            onToggleVisibility={handleToggleVisibility}
          />
        </aside>

        {/* MAIN CONTENT: PREVIEW + EDITOR */}
        <div className="flex flex-col flex-1 overflow-hidden">
          {/* PREVIEW AREA */}
          <div className={`${selectedSection ? 'flex-[2]' : 'flex-1'} overflow-hidden transition-all`}>
            <PreviewFrame
              subdomain={tenant?.subdomain ?? ''}
              slug={page.slug}
              refreshKey={refreshKey + (saveStatus === 'saved' ? 1 : 0)}
              device={device}
              onDeviceChange={setDevice}
            />
          </div>

          {/* EDITOR PANEL */}
          {selectedSection && (
            <div className="flex-1 bg-white border-t border-gray-200 overflow-y-auto">
              <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                <div>
                  <h2 className="font-semibold text-gray-800 text-sm">
                    Editando: {selectedSection.type}
                  </h2>
                  <p className="text-xs text-gray-400">Los cambios se guardan automáticamente</p>
                </div>
                <button
                  onClick={() => setSelectedSectionId(null)}
                  className="text-gray-400 hover:text-gray-600 text-lg"
                  title="Cerrar editor"
                >
                  ✕
                </button>
              </div>
              <div className="p-4">
                {editingContent && (
                  <SectionEditorResolver
                    section={{ ...selectedSection, content: editingContent }}
                    onChange={handleContentChange}
                  />
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
