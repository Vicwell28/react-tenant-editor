export type DeviceType = 'mobile' | 'tablet' | 'desktop'

interface DeviceToggleProps {
  current: DeviceType
  onChange: (device: DeviceType) => void
}

const devices: { type: DeviceType; icon: string; label: string }[] = [
  { type: 'mobile', icon: '📱', label: 'Móvil' },
  { type: 'tablet', icon: '💻', label: 'Tablet' },
  { type: 'desktop', icon: '🖥️', label: 'Escritorio' },
]

export default function DeviceToggle({ current, onChange }: DeviceToggleProps) {
  return (
    <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
      {devices.map((d) => (
        <button
          key={d.type}
          title={d.label}
          onClick={() => onChange(d.type)}
          className={`px-3 py-1.5 rounded-md text-sm transition-colors ${
            current === d.type ? 'bg-white shadow text-blue-600 font-medium' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          {d.icon}
        </button>
      ))}
    </div>
  )
}
