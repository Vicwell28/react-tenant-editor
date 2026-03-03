import Input from '../common/Input'
import ListEditor from '../common/ListEditor'
import type { StatsContent, StatItem } from '../../types'

interface StatsEditorProps {
  content: StatsContent
  onChange: (content: StatsContent) => void
}

export default function StatsEditor({ content, onChange }: StatsEditorProps) {
  return (
    <div className="flex flex-col gap-4">
      <Input label="Título (opcional)" value={content.heading ?? ''} onChange={(v) => onChange({ ...content, heading: v })} />
      <div>
        <p className="text-sm font-medium text-gray-700 mb-2">Estadísticas</p>
        <ListEditor<StatItem>
          items={content.items}
          onChange={(items) => onChange({ ...content, items })}
          createItem={() => ({ value: '100', label: 'Nueva estadística', icon: '📊' })}
          addLabel="➕ Agregar estadística"
          renderItem={(item, _i, update) => (
            <div className="flex flex-col gap-2 pr-8">
              <Input label="Valor" value={item.value} onChange={(v) => update({ ...item, value: v })} />
              <Input label="Etiqueta" value={item.label} onChange={(v) => update({ ...item, label: v })} />
              <Input label="Icono" value={item.icon ?? ''} onChange={(v) => update({ ...item, icon: v })} />
            </div>
          )}
        />
      </div>
    </div>
  )
}
