import { useState } from 'react'
import { Menu, X, Globe, ArrowRight, RotateCcw } from 'lucide-react'
import { SectorConfig } from '../lib/types'
import { sectorsData } from '../lib/data'
import NexorLogo from './NexorLogo'

interface NavigationProps {
  activeSector: SectorConfig
  onSelectSector: (id: string) => void
}

export default function Navigation({ activeSector, onSelectSector }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [showSectorDropdown, setShowSectorDropdown] = useState(false)

  const isDemoMode = activeSector.id !== 'nexor'

  const links = [
    { name: 'Antes vs Después', href: '#before-after' },
    { name: 'Beneficios', href: '#benefits' },
    { name: 'Explora Sectores', href: '#explore-sectors' },
    { name: 'Proceso', href: '#process' },
    { name: 'Testimonios', href: '#testimonials' },
    { name: 'FAQ', href: '#faq' },
  ]

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      {/* Top Warning Banner for Demo Mode */}
      {isDemoMode && (
        <div 
          className="w-full text-center py-2 px-4 flex flex-wrap items-center justify-center gap-3 text-xs md:text-sm font-semibold transition-all duration-300"
          style={{ 
            backgroundColor: `${activeSector.colors.accent}15`, 
            borderBottom: `1px solid ${activeSector.colors.accent}30`,
            color: activeSector.colors.accent 
          }}
        >
          <span className="flex items-center gap-1.5 animate-pulse">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: activeSector.colors.accent }} />
            Demo de {activeSector.name} Activa • El sitio completo se ha transformado
          </span>
          <button
            onClick={() => onSelectSector('nexor')}
            className="flex items-center gap-1 px-2.5 py-1 rounded bg-accent/10 border border-accent/20 hover:bg-accent hover:text-primary transition-all text-xs font-bold font-sans"
            style={{ 
              backgroundColor: `${activeSector.colors.accent}20`,
              borderColor: `${activeSector.colors.accent}40`,
            }}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Volver a NexorDT
          </button>
        </div>
      )}

      {/* Main Glassmorphism Navbar */}
      <nav 
        className="w-full border-b backdrop-blur-xl transition-all duration-300 px-4 sm:px-6 lg:px-8 py-4"
        style={{ 
          backgroundColor: `${activeSector.colors.primary}e0`, 
          borderColor: isDemoMode ? `${activeSector.colors.accent}1c` : 'rgba(255, 255, 255, 0.08)' 
        }}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo */}
          <button
            onClick={() => onSelectSector('nexor')}
            className="focus:outline-none transition-transform hover:scale-[1.02]"
          >
            <NexorLogo size={38} activeSector={activeSector} showText={true} />
          </button>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-8">
            {!isDemoMode && links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-white/70 hover:text-white transition-colors text-xs font-medium uppercase tracking-wider hover:opacity-100"
              >
                {link.name}
              </a>
            ))}

            {/* Quick Sector Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowSectorDropdown(!showSectorDropdown)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-all"
                style={{ 
                  borderColor: isDemoMode ? `${activeSector.colors.accent}40` : 'rgba(255,255,255,0.15)',
                  color: isDemoMode ? activeSector.colors.accent : '#ffffff',
                  backgroundColor: isDemoMode ? `${activeSector.colors.accent}0a` : 'transparent'
                }}
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Explorar Demos ({Object.keys(sectorsData).length - 1})</span>
                <span className="text-[10px] opacity-65">▼</span>
              </button>

              {/* Dropdown Menu */}
              {showSectorDropdown && (
                <div 
                  className="absolute right-0 mt-3 w-72 rounded-xl p-3 border shadow-2xl backdrop-blur-2xl z-50 grid grid-cols-1 gap-1"
                  style={{ 
                    backgroundColor: `${activeSector.colors.secondary}f9`, 
                    borderColor: 'rgba(255, 255, 255, 0.12)' 
                  }}
                >
                  <p className="text-[10px] font-bold text-white/50 uppercase tracking-widest px-2.5 pb-2 border-b border-white/5 mb-1">
                    Selecciona una Demo Real
                  </p>
                  <div className="max-h-80 overflow-y-auto pr-1 space-y-1">
                    {Object.values(sectorsData).map((sec) => (
                      <button
                        key={sec.id}
                        onClick={() => {
                          onSelectSector(sec.id)
                          setShowSectorDropdown(false)
                        }}
                        className={`w-full text-left flex items-center justify-between p-2.5 rounded-lg transition-all text-xs ${
                          activeSector.id === sec.id 
                            ? 'bg-white/10 text-white font-semibold' 
                            : 'text-white/70 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className="text-sm opacity-90">{sec.emoji}</span>
                          <span>{sec.name}</span>
                        </span>
                        {activeSector.id === sec.id && (
                          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: activeSector.colors.accent }} />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Action Button */}
          <div className="hidden sm:flex items-center gap-4">
            {isDemoMode && (
              <button
                onClick={() => onSelectSector('nexor')}
                className="text-xs font-semibold text-white/60 hover:text-white transition-colors"
              >
                Cerrar Demo
              </button>
            )}
            <a
              href={isDemoMode ? `https://wa.me/573002831004?text=${encodeURIComponent(activeSector.whatsappMessage)}` : '#explore-sectors'}
              className="px-5 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5"
              style={{ 
                backgroundColor: activeSector.colors.accent, 
                color: activeSector.colors.primary === '#050212' || activeSector.colors.primary === '#03001e' ? '#000000' : activeSector.colors.primary
              }}
            >
              {isDemoMode ? activeSector.ctaText : 'Ver Demos Reales'}
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg text-white/80 hover:text-white transition-colors focus:outline-none"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Dropdown Panel */}
        {isOpen && (
          <div className="lg:hidden mt-4 pt-4 border-t border-white/5 space-y-3">
            {!isDemoMode && links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block text-white/70 hover:text-white py-2 text-sm font-medium"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}

            <div className="pt-2 border-t border-white/5">
              <p className="text-[10px] font-bold text-white/40 uppercase tracking-wider mb-2">
                Cambiar de Sector / Demo
              </p>
              <div className="grid grid-cols-2 gap-2 max-h-56 overflow-y-auto">
                {Object.values(sectorsData).map((sec) => (
                  <button
                    key={sec.id}
                    onClick={() => {
                      onSelectSector(sec.id)
                      setIsOpen(false)
                    }}
                    className="flex items-center gap-1.5 p-2 rounded bg-white/5 hover:bg-white/10 text-left text-xs text-white/80 transition-all"
                  >
                    <span>{sec.emoji}</span>
                    <span className="truncate">{sec.name.split('/')[0]}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-2 pt-4">
              <a
                href={`https://wa.me/573002831004?text=${encodeURIComponent(activeSector.whatsappMessage)}`}
                className="w-full text-center py-3 rounded-lg text-xs font-bold flex items-center justify-center gap-2"
                style={{ backgroundColor: activeSector.colors.accent, color: '#03001e' }}
              >
                {isDemoMode ? activeSector.ctaText : 'Iniciar Proyecto'}
                <ArrowRight className="w-4 h-4" />
              </a>
              {isDemoMode && (
                <button
                  onClick={() => {
                    onSelectSector('nexor')
                    setIsOpen(false)
                  }}
                  className="w-full text-center py-3 rounded-lg border border-white/10 text-xs font-semibold text-white/70 hover:bg-white/5"
                >
                  Volver a Agencia NexorDT
                </button>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
