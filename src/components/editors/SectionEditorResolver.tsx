import type { Section } from '../../types'
import HeroEditor from './HeroEditor'
import AboutEditor from './AboutEditor'
import ServicesEditor from './ServicesEditor'
import TeamEditor from './TeamEditor'
import TestimonialsEditor from './TestimonialsEditor'
import StatsEditor from './StatsEditor'
import CtaBannerEditor from './CtaBannerEditor'
import FaqEditor from './FaqEditor'
import PricingEditor from './PricingEditor'
import GalleryEditor from './GalleryEditor'
import ContactFormEditor from './ContactFormEditor'
import FooterEditor from './FooterEditor'
import type {
  HeroContent,
  AboutContent,
  ServicesContent,
  TeamContent,
  TestimonialsContent,
  StatsContent,
  CtaBannerContent,
  FaqContent,
  PricingContent,
  GalleryContent,
  ContactFormContent,
  FooterContent,
} from '../../types'

interface SectionEditorResolverProps {
  section: Section
  onChange: (content: Section['content']) => void
}

export default function SectionEditorResolver({ section, onChange }: SectionEditorResolverProps) {
  const { type, content } = section
  switch (type) {
    case 'hero': return <HeroEditor content={content as HeroContent} onChange={onChange} />
    case 'about': return <AboutEditor content={content as AboutContent} onChange={onChange} />
    case 'services': return <ServicesEditor content={content as ServicesContent} onChange={onChange} />
    case 'team': return <TeamEditor content={content as TeamContent} onChange={onChange} />
    case 'testimonials': return <TestimonialsEditor content={content as TestimonialsContent} onChange={onChange} />
    case 'stats': return <StatsEditor content={content as StatsContent} onChange={onChange} />
    case 'cta-banner': return <CtaBannerEditor content={content as CtaBannerContent} onChange={onChange} />
    case 'faq': return <FaqEditor content={content as FaqContent} onChange={onChange} />
    case 'pricing': return <PricingEditor content={content as PricingContent} onChange={onChange} />
    case 'gallery': return <GalleryEditor content={content as GalleryContent} onChange={onChange} />
    case 'contact-form': return <ContactFormEditor content={content as ContactFormContent} onChange={onChange} />
    case 'footer': return <FooterEditor content={content as FooterContent} onChange={onChange} />
    default: return <div className="text-gray-400 text-sm p-4">Editor no disponible para este tipo de sección.</div>
  }
}
