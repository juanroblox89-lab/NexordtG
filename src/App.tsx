import { useState } from 'react'
import ParticleBackground from './components/ParticleBackground'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import BeforeAfter from './components/BeforeAfter'
import SectorSelector from './components/SectorSelector'
import Benefits from './components/Benefits'
import WorkProcess from './components/WorkProcess'
import PricingSection from './components/PricingSection'
import TestimonialsSection from './components/TestimonialsSection'
import FAQSection from './components/FAQSection'
import CTASection from './components/CTASection'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

import { sectorsData } from './lib/data'
import { SectorConfig } from './lib/types'

export default function App() {
  // Main state holding the active sector configuration (defaulting to flagship NexorDT)
  const [activeSector, setActiveSector] = useState<SectorConfig>(sectorsData.nexor)

  const handleSelectSector = (id: string) => {
    if (sectorsData[id]) {
      setActiveSector(sectorsData[id])
    }
  }

  const navigateToSectors = () => {
    const selectorElement = document.getElementById('explore-sectors')
    if (selectorElement) {
      selectorElement.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="min-h-screen bg-[#03001e] text-white relative font-sans overflow-x-hidden antialiased select-none">
      
      {/* Dynamic Background Particle System */}
      <ParticleBackground />

      {/* Dynamic Navigation with Active Demo Indicators */}
      <Navigation activeSector={activeSector} onSelectSector={handleSelectSector} />

      {/* Main Content Layout */}
      <main className="relative">
        
        {/* Dynamic Hero with high-fidelity mockups */}
        <Hero activeSector={activeSector} onNavigateToSectors={navigateToSectors} />

        {/* Before vs After conversion comparisons */}
        <BeforeAfter />

        {/* Dynamic Multi-Sector Simulator Grid */}
        <SectorSelector activeSector={activeSector} onSelectSector={handleSelectSector} />

        {/* Key business advantages */}
        <Benefits />

        {/* Modern 8-day technical process */}
        <WorkProcess />

        {/* Real-time calculated pricing plans and customized packages */}
        <PricingSection activeSector={activeSector} />

        {/* Customer social-proof and ratings */}
        <TestimonialsSection activeSector={activeSector} />

        {/* Intelligent collapsible FAQ menu */}
        <FAQSection activeSector={activeSector} />

        {/* High-conversion final call-to-action */}
        <CTASection activeSector={activeSector} onSelectSector={handleSelectSector} />

      </main>

      {/* Customized Footer */}
      <Footer activeSector={activeSector} onSelectSector={handleSelectSector} />

      {/* Floating Dynamic WhatsApp Button */}
      <WhatsAppButton activeSector={activeSector} />

    </div>
  )
}
