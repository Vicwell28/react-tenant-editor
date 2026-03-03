export interface Tenant {
  id: string
  subdomain: string
  name: string
  logo?: string
  favicon?: string
  status: 'active' | 'inactive'
  theme: {
    primaryColor: string
    secondaryColor: string
    accentColor: string
    fontHeading?: string
    fontBody?: string
    borderRadius?: string
    customCss?: string
  }
  metadata: {
    title: string
    description: string
    ogImage?: string
    keywords?: string[]
  }
  pages?: import('./page').Page[]
  createdAt: string
  updatedAt: string
}
