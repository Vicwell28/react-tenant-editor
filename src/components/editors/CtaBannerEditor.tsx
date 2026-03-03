import Input from '../common/Input'
import TextArea from '../common/TextArea'
import ColorPicker from '../common/ColorPicker'
import type { CtaBannerContent } from '../../types'

interface CtaBannerEditorProps {
  content: CtaBannerContent
  onChange: (content: CtaBannerContent) => void
}

export default function CtaBannerEditor({ content, onChange }: CtaBannerEditorProps) {
  const set = <K extends keyof CtaBannerContent>(key: K, value: CtaBannerContent[K]) =>
    onChange({ ...content, [key]: value })

  return (
    <div className="flex flex-col gap-4">
      <Input label="Título" value={content.heading} onChange={(v) => set('heading', v)} />
      <TextArea label="Descripción" value={content.description ?? ''} onChange={(v) => set('description', v)} />
      <Input label="Texto del botón" value={content.ctaText ?? ''} onChange={(v) => set('ctaText', v)} />
      <Input label="URL del botón" value={content.ctaUrl ?? ''} onChange={(v) => set('ctaUrl', v)} />
      <ColorPicker label="Color de fondo" value={content.backgroundColor ?? '#3B82F6'} onChange={(v) => set('backgroundColor', v)} />
    </div>
  )
}
