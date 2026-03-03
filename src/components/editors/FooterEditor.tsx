import TextArea from '../common/TextArea'
import Input from '../common/Input'
import ListEditor from '../common/ListEditor'
import type { FooterContent, SocialLink } from '../../types'

interface FooterEditorProps {
  content: FooterContent
  onChange: (content: FooterContent) => void
}

export default function FooterEditor({ content, onChange }: FooterEditorProps) {
  return (
    <div className="flex flex-col gap-4">
      <TextArea label="Texto de copyright" value={content.text ?? ''} onChange={(v) => onChange({ ...content, text: v })} rows={2} />
      <div>
        <p className="text-sm font-medium text-gray-700 mb-2">Redes sociales</p>
        <ListEditor<SocialLink>
          items={content.socialLinks ?? []}
          onChange={(socialLinks) => onChange({ ...content, socialLinks })}
          createItem={() => ({ platform: 'Twitter', url: '' })}
          addLabel="➕ Agregar red social"
          renderItem={(link, _i, update) => (
            <div className="flex flex-col gap-2 pr-8">
              <Input label="Plataforma" value={link.platform} onChange={(v) => update({ ...link, platform: v })} />
              <Input label="URL" value={link.url} onChange={(v) => update({ ...link, url: v })} />
            </div>
          )}
        />
      </div>
    </div>
  )
}
