import { useState, useEffect } from 'react'
import { fetchTenants } from '../api/tenants'
import type { Tenant } from '../types'

export function useTenants() {
  const [tenants, setTenants] = useState<Tenant[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    setLoading(true)
    fetchTenants()
      .then(setTenants)
      .catch((e: unknown) => setError(e instanceof Error ? e.message : 'Error desconocido'))
      .finally(() => setLoading(false))
  }, [])

  return { tenants, loading, error }
}
