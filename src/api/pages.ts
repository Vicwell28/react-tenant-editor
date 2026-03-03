import request from './client'
import type { Page, SectionContent } from '../types'

export function fetchPage(pageId: string): Promise<Page> {
  return request<Page>(`/api/pages/${pageId}`)
}

export function updatePage(pageId: string, data: Partial<Page>): Promise<Page> {
  return request<Page>(`/api/pages/${pageId}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export function updateSection(
  pageId: string,
  sectionId: string,
  content: SectionContent,
): Promise<void> {
  return request<void>(`/api/pages/${pageId}/sections/${sectionId}`, {
    method: 'PATCH',
    body: JSON.stringify({ content }),
  })
}
