export type SectionType =
  | 'hero'
  | 'about'
  | 'services'
  | 'team'
  | 'testimonials'
  | 'gallery'
  | 'contact-form'
  | 'cta-banner'
  | 'faq'
  | 'pricing'
  | 'stats'
  | 'footer'

export interface HeroContent {
  heading: string
  subheading?: string
  ctaText?: string
  ctaUrl?: string
  ctaSecondaryText?: string
  ctaSecondaryUrl?: string
  backgroundImage?: string
  overlayOpacity?: number
}

export interface AboutContent {
  heading: string
  description: string
  image?: string
  imagePosition?: 'left' | 'right'
}

export interface ServiceItem {
  icon?: string
  title: string
  description: string
}

export interface ServicesContent {
  heading: string
  subtitle?: string
  items: ServiceItem[]
}

export interface TeamMember {
  name: string
  role: string
  image?: string
  bio?: string
}

export interface TeamContent {
  heading: string
  members: TeamMember[]
}

export interface TestimonialItem {
  quote: string
  author: string
  role?: string
  rating?: number
}

export interface TestimonialsContent {
  heading: string
  items: TestimonialItem[]
}

export interface GalleryImage {
  url: string
  alt?: string
  caption?: string
}

export interface GalleryContent {
  heading: string
  images: GalleryImage[]
}

export interface ContactFormContent {
  heading: string
  subtitle?: string
  email?: string
  phone?: string
  address?: string
}

export interface CtaBannerContent {
  heading: string
  description?: string
  ctaText?: string
  ctaUrl?: string
  backgroundColor?: string
}

export interface FaqItem {
  question: string
  answer: string
}

export interface FaqContent {
  heading: string
  items: FaqItem[]
}

export interface PricingPlan {
  name: string
  price: string
  features: string[]
  highlighted?: boolean
}

export interface PricingContent {
  heading: string
  subtitle?: string
  plans: PricingPlan[]
}

export interface StatItem {
  value: string
  label: string
  icon?: string
}

export interface StatsContent {
  heading?: string
  items: StatItem[]
}

export interface SocialLink {
  platform: string
  url: string
}

export interface FooterContent {
  text?: string
  socialLinks?: SocialLink[]
}

export type SectionContent =
  | HeroContent
  | AboutContent
  | ServicesContent
  | TeamContent
  | TestimonialsContent
  | GalleryContent
  | ContactFormContent
  | CtaBannerContent
  | FaqContent
  | PricingContent
  | StatsContent
  | FooterContent

export interface Section {
  id: string
  type: SectionType
  order: number
  visible: boolean
  content: SectionContent
}

export interface Page {
  id: string
  tenantId: string
  templateId: string
  slug: string
  title: string
  isPublished: boolean
  sections: Section[]
  metadata: {
    title: string
    description: string
    ogImage?: string
  }
  createdAt: string
  updatedAt: string
}
