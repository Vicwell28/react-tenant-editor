import { useState, useEffect } from 'react'
import { fetchPage } from '../api/pages'
import type { Page } from '../types'

export function usePage(pageId: string) {
  const [page, setPage] = useState<Page | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!pageId) return
    setLoading(true)
    fetchPage(pageId)
      .then(setPage)
      .catch((e: unknown) => setError(e instanceof Error ? e.message : 'Error desconocido'))
      .finally(() => setLoading(false))
  }, [pageId])

  return { page, setPage, loading, error }
}
