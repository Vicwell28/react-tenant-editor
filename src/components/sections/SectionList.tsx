import type { Section, SectionType } from '../../types'

const sectionLabels: Record<SectionType, string> = {
  hero: 'Hero',
  about: 'Acerca de',
  services: 'Servicios',
  team: 'Equipo',
  testimonials: 'Testimonios',
  gallery: 'Galería',
  'contact-form': 'Contacto',
  'cta-banner': 'Banner CTA',
  faq: 'Preguntas Frecuentes',
  pricing: 'Precios',
  stats: 'Estadísticas',
  footer: 'Pie de Página',
}

const sectionIcons: Record<SectionType, string> = {
  hero: '🌟',
  about: 'ℹ️',
  services: '⚙️',
  team: '👥',
  testimonials: '💬',
  gallery: '🖼️',
  'contact-form': '📧',
  'cta-banner': '📢',
  faq: '❓',
  pricing: '💰',
  stats: '📊',
  footer: '🔻',
}

interface SectionListProps {
  sections: Section[]
  selectedId?: string
  onSelect: (sectionId: string) => void
  onToggleVisibility: (sectionId: string) => void
}

export default function SectionList({ sections, selectedId, onSelect, onToggleVisibility }: SectionListProps) {
  const sorted = [...sections].sort((a, b) => a.order - b.order)
  return (
    <div className="flex flex-col gap-0.5 p-2">
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-2 mb-2">Secciones</p>
      {sorted.map((section) => (
        <div
          key={section.id}
          className={`flex items-center gap-2 px-2 py-2 rounded-lg cursor-pointer transition-colors ${
            selectedId === section.id ? 'bg-blue-50 border border-blue-200' : 'hover:bg-gray-50'
          }`}
          onClick={() => onSelect(section.id)}
        >
          <span className="text-gray-400 text-xs select-none">☰</span>
          <span className="text-sm">{sectionIcons[section.type]}</span>
          <span className={`flex-1 text-sm truncate ${selectedId === section.id ? 'text-blue-700 font-medium' : 'text-gray-700'}`}>
            {sectionLabels[section.type]}
          </span>
          <button
            onClick={(e) => { e.stopPropagation(); onToggleVisibility(section.id) }}
            title={section.visible ? 'Ocultar sección' : 'Mostrar sección'}
            className={`text-base transition-opacity ${section.visible ? 'opacity-100' : 'opacity-30'}`}
          >
            👁️
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onSelect(section.id) }}
            className="text-gray-400 hover:text-blue-500 text-sm"
            title="Editar"
          >
            ✏️
          </button>
        </div>
      ))}
    </div>
  )
}
