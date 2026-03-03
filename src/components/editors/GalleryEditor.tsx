import Input from '../common/Input'
import ListEditor from '../common/ListEditor'
import type { GalleryContent, GalleryImage } from '../../types'

interface GalleryEditorProps {
  content: GalleryContent
  onChange: (content: GalleryContent) => void
}

export default function GalleryEditor({ content, onChange }: GalleryEditorProps) {
  return (
    <div className="flex flex-col gap-4">
      <Input label="Título" value={content.heading} onChange={(v) => onChange({ ...content, heading: v })} />
      <div>
        <p className="text-sm font-medium text-gray-700 mb-2">Imágenes</p>
        <ListEditor<GalleryImage>
          items={content.images}
          onChange={(images) => onChange({ ...content, images })}
          createItem={() => ({ url: '', alt: '', caption: '' })}
          addLabel="➕ Agregar imagen"
          renderItem={(img, _i, update) => (
            <div className="flex flex-col gap-2 pr-8">
              <Input label="URL" value={img.url} onChange={(v) => update({ ...img, url: v })} />
              <Input label="Texto alternativo" value={img.alt ?? ''} onChange={(v) => update({ ...img, alt: v })} />
              <Input label="Descripción" value={img.caption ?? ''} onChange={(v) => update({ ...img, caption: v })} />
            </div>
          )}
        />
      </div>
    </div>
  )
}
