import Input from '../common/Input'
import TextArea from '../common/TextArea'
import ListEditor from '../common/ListEditor'
import type { TestimonialsContent, TestimonialItem } from '../../types'

interface TestimonialsEditorProps {
  content: TestimonialsContent
  onChange: (content: TestimonialsContent) => void
}

export default function TestimonialsEditor({ content, onChange }: TestimonialsEditorProps) {
  return (
    <div className="flex flex-col gap-4">
      <Input label="Título" value={content.heading} onChange={(v) => onChange({ ...content, heading: v })} />
      <div>
        <p className="text-sm font-medium text-gray-700 mb-2">Testimonios</p>
        <ListEditor<TestimonialItem>
          items={content.items}
          onChange={(items) => onChange({ ...content, items })}
          createItem={() => ({ quote: '', author: '', role: '', rating: 5 })}
          addLabel="➕ Agregar testimonio"
          renderItem={(item, _i, update) => (
            <div className="flex flex-col gap-2 pr-8">
              <TextArea label="Testimonio" value={item.quote} onChange={(v) => update({ ...item, quote: v })} rows={3} />
              <Input label="Autor" value={item.author} onChange={(v) => update({ ...item, author: v })} />
              <Input label="Cargo" value={item.role ?? ''} onChange={(v) => update({ ...item, role: v })} />
              <div className="flex flex-col gap-1">
                <label className="text-sm font-medium text-gray-700">Calificación</label>
                <select
                  value={item.rating ?? 5}
                  onChange={(e) => update({ ...item, rating: Number(e.target.value) })}
                  className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {[1,2,3,4,5].map(n => <option key={n} value={n}>{n} ⭐</option>)}
                </select>
              </div>
            </div>
          )}
        />
      </div>
    </div>
  )
}
