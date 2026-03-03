import Input from '../common/Input'
import TextArea from '../common/TextArea'
import ListEditor from '../common/ListEditor'
import type { FaqContent, FaqItem } from '../../types'

interface FaqEditorProps {
  content: FaqContent
  onChange: (content: FaqContent) => void
}

export default function FaqEditor({ content, onChange }: FaqEditorProps) {
  return (
    <div className="flex flex-col gap-4">
      <Input label="Título" value={content.heading} onChange={(v) => onChange({ ...content, heading: v })} />
      <div>
        <p className="text-sm font-medium text-gray-700 mb-2">Preguntas y respuestas</p>
        <ListEditor<FaqItem>
          items={content.items}
          onChange={(items) => onChange({ ...content, items })}
          createItem={() => ({ question: 'Nueva pregunta', answer: '' })}
          addLabel="➕ Agregar pregunta"
          renderItem={(item, _i, update) => (
            <div className="flex flex-col gap-2 pr-8">
              <Input label="Pregunta" value={item.question} onChange={(v) => update({ ...item, question: v })} />
              <TextArea label="Respuesta" value={item.answer} onChange={(v) => update({ ...item, answer: v })} rows={3} />
            </div>
          )}
        />
      </div>
    </div>
  )
}
