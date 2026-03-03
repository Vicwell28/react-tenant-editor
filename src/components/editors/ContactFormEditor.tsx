import Input from '../common/Input'
import TextArea from '../common/TextArea'
import type { ContactFormContent } from '../../types'

interface ContactFormEditorProps {
  content: ContactFormContent
  onChange: (content: ContactFormContent) => void
}

export default function ContactFormEditor({ content, onChange }: ContactFormEditorProps) {
  const set = <K extends keyof ContactFormContent>(key: K, value: ContactFormContent[K]) =>
    onChange({ ...content, [key]: value })

  return (
    <div className="flex flex-col gap-4">
      <Input label="Título" value={content.heading} onChange={(v) => set('heading', v)} />
      <Input label="Subtítulo" value={content.subtitle ?? ''} onChange={(v) => set('subtitle', v)} />
      <Input label="Email" value={content.email ?? ''} onChange={(v) => set('email', v)} type="email" />
      <Input label="Teléfono" value={content.phone ?? ''} onChange={(v) => set('phone', v)} />
      <TextArea label="Dirección" value={content.address ?? ''} onChange={(v) => set('address', v)} rows={2} />
    </div>
  )
}
