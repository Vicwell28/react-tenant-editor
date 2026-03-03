import request from './client'
import type { Tenant } from '../types'

export function fetchTenants(): Promise<Tenant[]> {
  return request<Tenant[]>('/api/tenants')
}
