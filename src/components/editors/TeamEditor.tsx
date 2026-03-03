import Input from '../common/Input'
import TextArea from '../common/TextArea'
import ListEditor from '../common/ListEditor'
import type { TeamContent, TeamMember } from '../../types'

interface TeamEditorProps {
  content: TeamContent
  onChange: (content: TeamContent) => void
}

export default function TeamEditor({ content, onChange }: TeamEditorProps) {
  return (
    <div className="flex flex-col gap-4">
      <Input label="Título" value={content.heading} onChange={(v) => onChange({ ...content, heading: v })} />
      <div>
        <p className="text-sm font-medium text-gray-700 mb-2">Miembros del equipo</p>
        <ListEditor<TeamMember>
          items={content.members}
          onChange={(members) => onChange({ ...content, members })}
          createItem={() => ({ name: 'Nuevo miembro', role: 'Cargo', image: '', bio: '' })}
          addLabel="➕ Agregar miembro"
          renderItem={(member, _i, update) => (
            <div className="flex flex-col gap-2 pr-8">
              <Input label="Nombre" value={member.name} onChange={(v) => update({ ...member, name: v })} />
              <Input label="Cargo" value={member.role} onChange={(v) => update({ ...member, role: v })} />
              <Input label="URL de imagen" value={member.image ?? ''} onChange={(v) => update({ ...member, image: v })} />
              <TextArea label="Biografía" value={member.bio ?? ''} onChange={(v) => update({ ...member, bio: v })} rows={2} />
            </div>
          )}
        />
      </div>
    </div>
  )
}
