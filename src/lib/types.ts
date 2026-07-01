export type SectorType =
  | 'nexor'
  | 'dentist'
  | 'restaurant'
  | 'gym'
  | 'lawyer'
  | 'realestate'
  | 'barber'
  | 'hotel'
  | 'car'
  | 'ecommerce'
  | 'academy'

export interface ThemeColors {
  primary: string      // Dark primary background
  secondary: string    // Slightly lighter card background
  accent: string       // Neon highlight color
  accentMuted: string  // Accompanying translucent highlight
  text: string         // Body text color
  gradient: string     // Subtle CSS gradient string
}

export interface SectorService {
  title: string
  description: string
  iconName: string // Lucide icon identifier
}

export interface SectorTestimonial {
  name: string
  role: string
  company: string
  quote: string
  rating: number
  avatarInitials: string
}

export interface SectorFAQ {
  question: string
  answer: string
}

export interface SectorConfig {
  id: SectorType
  name: string
  emoji: string
  title: string
  subtitle: string
  description: string
  colors: ThemeColors
  ctaText: string
  whatsappMessage: string
  servicesTitle: string
  services: SectorService[]
  testimonials: SectorTestimonial[]
  faqs: SectorFAQ[]
  pricingTitle?: string
  pricingDescription?: string
}
