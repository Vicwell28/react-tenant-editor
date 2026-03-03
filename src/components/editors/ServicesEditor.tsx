import Input from '../common/Input'
import TextArea from '../common/TextArea'
import ListEditor from '../common/ListEditor'
import type { ServicesContent, ServiceItem } from '../../types'

interface ServicesEditorProps {
  content: ServicesContent
  onChange: (content: ServicesContent) => void
}

export default function ServicesEditor({ content, onChange }: ServicesEditorProps) {
  return (
    <div className="flex flex-col gap-4">
      <Input label="Título de sección" value={content.heading} onChange={(v) => onChange({ ...content, heading: v })} />
      <Input label="Subtítulo" value={content.subtitle ?? ''} onChange={(v) => onChange({ ...content, subtitle: v })} />
      <div>
        <p className="text-sm font-medium text-gray-700 mb-2">Servicios</p>
        <ListEditor<ServiceItem>
          items={content.items}
          onChange={(items) => onChange({ ...content, items })}
          createItem={() => ({ icon: '⭐', title: 'Nuevo servicio', description: '' })}
          addLabel="➕ Agregar servicio"
          renderItem={(item, _i, update) => (
            <div className="flex flex-col gap-2 pr-8">
              <Input label="Icono" value={item.icon ?? ''} onChange={(v) => update({ ...item, icon: v })} />
              <Input label="Título" value={item.title} onChange={(v) => update({ ...item, title: v })} />
              <TextArea label="Descripción" value={item.description} onChange={(v) => update({ ...item, description: v })} rows={2} />
            </div>
          )}
        />
      </div>
    </div>
  )
}
