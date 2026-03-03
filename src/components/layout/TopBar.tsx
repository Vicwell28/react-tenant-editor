import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import SaveStatus from '../common/SaveStatus'

type Status = 'idle' | 'saving' | 'saved' | 'error'

interface TopBarProps {
  backUrl?: string
  backLabel?: string
  title?: string
  subtitle?: string
  saveStatus?: Status
  lastSaved?: Date | null
  actions?: ReactNode
}

export default function TopBar({ backUrl, backLabel, title, subtitle, saveStatus = 'idle', lastSaved, actions }: TopBarProps) {
  return (
    <div className="flex items-center justify-between w-full">
      <div className="flex items-center gap-3">
        {backUrl && (
          <Link to={backUrl} className="text-gray-500 hover:text-gray-700 text-sm flex items-center gap-1">
            ← {backLabel ?? 'Volver'}
          </Link>
        )}
        {(title || subtitle) && (
          <div>
            {title && <h1 className="text-sm font-semibold text-gray-800">{title}</h1>}
            {subtitle && <p className="text-xs text-gray-500">{subtitle}</p>}
          </div>
        )}
      </div>
      <div className="flex items-center gap-3">
        <SaveStatus status={saveStatus} lastSaved={lastSaved} />
        {actions}
      </div>
    </div>
  )
}
