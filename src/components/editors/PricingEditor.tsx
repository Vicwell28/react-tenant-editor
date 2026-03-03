import Input from '../common/Input'
import Toggle from '../common/Toggle'
import ListEditor from '../common/ListEditor'
import type { PricingContent, PricingPlan } from '../../types'

interface PricingEditorProps {
  content: PricingContent
  onChange: (content: PricingContent) => void
}

export default function PricingEditor({ content, onChange }: PricingEditorProps) {
  return (
    <div className="flex flex-col gap-4">
      <Input label="Título" value={content.heading} onChange={(v) => onChange({ ...content, heading: v })} />
      <Input label="Subtítulo" value={content.subtitle ?? ''} onChange={(v) => onChange({ ...content, subtitle: v })} />
      <div>
        <p className="text-sm font-medium text-gray-700 mb-2">Planes</p>
        <ListEditor<PricingPlan>
          items={content.plans}
          onChange={(plans) => onChange({ ...content, plans })}
          createItem={() => ({ name: 'Nuevo plan', price: '$0', features: [], highlighted: false })}
          addLabel="➕ Agregar plan"
          renderItem={(plan, _i, update) => (
            <div className="flex flex-col gap-2 pr-8">
              <Input label="Nombre" value={plan.name} onChange={(v) => update({ ...plan, name: v })} />
              <Input label="Precio" value={plan.price} onChange={(v) => update({ ...plan, price: v })} />
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">Características (una por línea)</label>
                <textarea
                  rows={4}
                  value={plan.features.join('\n')}
                  onChange={(e) => update({ ...plan, features: e.target.value.split('\n').filter(Boolean) })}
                  className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                />
              </div>
              <Toggle label="Plan destacado" checked={plan.highlighted ?? false} onChange={(v) => update({ ...plan, highlighted: v })} />
            </div>
          )}
        />
      </div>
    </div>
  )
}
