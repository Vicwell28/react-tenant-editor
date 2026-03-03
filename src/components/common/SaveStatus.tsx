type Status = 'idle' | 'saving' | 'saved' | 'error'

interface SaveStatusProps {
  status: Status
  lastSaved?: Date | null
}

export default function SaveStatus({ status, lastSaved }: SaveStatusProps) {
  if (status === 'idle') return null
  return (
    <div className="flex items-center gap-1 text-sm">
      {status === 'saving' && <span className="text-blue-500">Guardando...</span>}
      {status === 'saved' && (
        <span className="text-green-600">
          Guardado ✅
          {lastSaved && <span className="text-gray-400 ml-1 text-xs">{lastSaved.toLocaleTimeString()}</span>}
        </span>
      )}
      {status === 'error' && <span className="text-red-500">Error ❌</span>}
    </div>
  )
}
