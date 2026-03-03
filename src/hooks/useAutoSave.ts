import { useState, useEffect, useRef } from 'react'
import { updateSection } from '../api/pages'
import type { SectionContent } from '../types'

type SaveStatus = 'idle' | 'saving' | 'saved' | 'error'

export function useAutoSave(
  pageId: string,
  sectionId: string,
  content: SectionContent | null,
  delay: number = 2000,
) {
  const [status, setStatus] = useState<SaveStatus>('idle')
  const [lastSaved, setLastSaved] = useState<Date | null>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isFirstRender = useRef(true)

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    if (!content || !pageId || !sectionId) return

    if (timerRef.current) clearTimeout(timerRef.current)
    setStatus('saving')

    timerRef.current = setTimeout(() => {
      updateSection(pageId, sectionId, content)
        .then(() => {
          setStatus('saved')
          setLastSaved(new Date())
        })
        .catch(() => setStatus('error'))
    }, delay)

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [content, pageId, sectionId, delay])

  return { status, lastSaved }
}
