import Input from '../common/Input'
import TextArea from '../common/TextArea'
import Toggle from '../common/Toggle'
import type { AboutContent } from '../../types'

interface AboutEditorProps {
  content: AboutContent
  onChange: (content: AboutContent) => void
}

export default function AboutEditor({ content, onChange }: AboutEditorProps) {
  const set = <K extends keyof AboutContent>(key: K, value: AboutContent[K]) =>
    onChange({ ...content, [key]: value })

  return (
    <div className="flex flex-col gap-4">
      <Input label="Título" value={content.heading} onChange={(v) => set('heading', v)} />
      <TextArea label="Descripción" value={content.description} onChange={(v) => set('description', v)} rows={5} />
      <Input label="URL de la imagen" value={content.image ?? ''} onChange={(v) => set('image', v)} />
      <Toggle
        label={`Posición imagen: ${content.imagePosition === 'right' ? 'Derecha' : 'Izquierda'}`}
        checked={content.imagePosition === 'right'}
        onChange={(v) => set('imagePosition', v ? 'right' : 'left')}
      />
    </div>
  )
}
