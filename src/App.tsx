/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import ParticleBackground from './components/ParticleBackground'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import PricingSection from './components/PricingSection'
import KeyInHandSection from './components/KeyInHandSection'
import PortfolioSection from './components/PortfolioSection'
import TestimonialsSection from './components/TestimonialsSection'
import FAQSection from './components/FAQSection'
import CTASection from './components/CTASection'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  return (
    <div className="min-h-screen bg-primary text-neutral-light relative font-sans overflow-x-hidden antialiased">
      {/* Floating Canvas Particle Backdrop */}
      <ParticleBackground />

      {/* Navigation Rail / Header */}
      <Navigation />

      {/* Content Sections */}
      <main className="relative">
        <Hero />
        <PricingSection />
        <KeyInHandSection />
        <PortfolioSection />
        <TestimonialsSection />
        <FAQSection />
        <CTASection />
      </main>

      {/* Footer Area */}
      <Footer />

      {/* Floating Interactive Widget */}
      <WhatsAppButton message="¡Hola NexorDT! Estoy interesado en conocer más sobre sus servicios de desarrollo de landing pages." />
    </div>
  )
}
