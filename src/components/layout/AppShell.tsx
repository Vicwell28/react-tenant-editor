import type { ReactNode } from 'react'

interface AppShellProps {
  sidebar?: ReactNode
  topBar?: ReactNode
  children: ReactNode
}

export default function AppShell({ sidebar, topBar, children }: AppShellProps) {
  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {sidebar && (
        <aside className="w-64 bg-white border-r border-gray-200 shadow-sm flex flex-col overflow-y-auto shrink-0">
          {sidebar}
        </aside>
      )}
      <div className="flex flex-col flex-1 overflow-hidden">
        {topBar && (
          <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between shrink-0">
            {topBar}
          </header>
        )}
        <main className="flex-1 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
