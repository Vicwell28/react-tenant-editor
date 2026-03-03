import Input from '../common/Input'
import TextArea from '../common/TextArea'
import SliderInput from '../common/SliderInput'
import type { HeroContent } from '../../types'

interface HeroEditorProps {
  content: HeroContent
  onChange: (content: HeroContent) => void
}

export default function HeroEditor({ content, onChange }: HeroEditorProps) {
  const set = <K extends keyof HeroContent>(key: K, value: HeroContent[K]) =>
    onChange({ ...content, [key]: value })

  return (
    <div className="flex flex-col gap-4">
      <Input label="Título principal" value={content.heading} onChange={(v) => set('heading', v)} />
      <TextArea label="Subtítulo" value={content.subheading ?? ''} onChange={(v) => set('subheading', v)} />
      <Input label="Texto del botón principal" value={content.ctaText ?? ''} onChange={(v) => set('ctaText', v)} />
      <Input label="URL del botón principal" value={content.ctaUrl ?? ''} onChange={(v) => set('ctaUrl', v)} />
      <Input label="Texto del botón secundario" value={content.ctaSecondaryText ?? ''} onChange={(v) => set('ctaSecondaryText', v)} />
      <Input label="URL del botón secundario" value={content.ctaSecondaryUrl ?? ''} onChange={(v) => set('ctaSecondaryUrl', v)} />
      <Input label="URL de imagen de fondo" value={content.backgroundImage ?? ''} onChange={(v) => set('backgroundImage', v)} />
      <SliderInput label="Opacidad del overlay" value={content.overlayOpacity ?? 50} onChange={(v) => set('overlayOpacity', v)} />
    </div>
  )
}
