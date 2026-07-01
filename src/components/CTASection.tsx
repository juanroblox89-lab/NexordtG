import { motion } from 'motion/react'
import { Sparkles, MessageCircle, ArrowRight } from 'lucide-react'
import { SectorConfig } from '../lib/types'

interface CTASectionProps {
  activeSector: SectorConfig
  onSelectSector: (id: string) => void
}

export default function CTASection({ activeSector, onSelectSector }: CTASectionProps) {
  const isDemoMode = activeSector.id !== 'nexor'

  const handleCTA = () => {
    const message = encodeURIComponent(activeSector.whatsappMessage)
    window.open(`https://wa.me/573002831004?text=${message}`, '_blank')
  }

  return (
    <section 
      className="py-24 px-4 transition-colors duration-700 relative overflow-hidden"
      style={{ backgroundColor: activeSector.colors.primary }}
    >
      {/* Dynamic ambient halo behind card */}
      <div 
        className="absolute bottom-0 right-0 w-[450px] h-[450px] rounded-full blur-[120px] pointer-events-none opacity-10 transition-colors duration-700" 
        style={{ backgroundColor: activeSector.colors.accent }}
      />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        
        {/* Glow Element */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-[1px] bg-gradient-to-r from-transparent via-[#00d4ff] to-transparent opacity-50" />

        <div 
          className="rounded-3xl border p-8 md:p-14 text-center space-y-6 relative overflow-hidden backdrop-blur-md"
          style={{ 
            borderColor: `${activeSector.colors.accent}20`,
            backgroundColor: `${activeSector.colors.secondary}80`
          }}
        >
          {/* Tag */}
          <span 
            className="inline-block px-3 py-1 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-widest"
            style={{ 
              backgroundColor: `${activeSector.colors.accent}12`, 
              color: activeSector.colors.accent 
            }}
          >
            Lanzamiento Exclusivo 2026
          </span>

          {/* Heading */}
          <h2 className="text-3xl md:text-5xl font-black font-display tracking-tight text-white leading-tight">
            {isDemoMode ? (
              <>¿Quieres una Web de <span style={{ color: activeSector.colors.accent }}>Esta Calidad</span> para tu Negocio?</>
            ) : (
              <>¿Listo para Impulsar tu <span style={{ color: activeSector.colors.accent }}>Presencia Digital</span>?</>
            )}
          </h2>

          {/* Subheading */}
          <p className="text-white/70 text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            {isDemoMode ? (
              `Has experimentado cómo se transforma toda la experiencia de tu marca en el simulador. Ahora, hazlo realidad para tu negocio en el sector de ${activeSector.name.split(' / ')[0]}.`
            ) : (
              'Deja atrás las plantillas baratas y lentas. Creamos un sistema optimizado que captura leads las 24 horas y duplica tu tasa de conversión.'
            )}
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <button
              onClick={handleCTA}
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-xs sm:text-sm font-black tracking-wide shadow-xl transition-all hover:scale-[1.03] flex items-center justify-center gap-2"
              style={{ 
                backgroundColor: activeSector.colors.accent, 
                color: activeSector.colors.primary === '#050212' || activeSector.colors.primary === '#03001e' ? '#000000' : activeSector.colors.primary
              }}
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>{isDemoMode ? `Iniciar Mi Proyecto ${activeSector.name.split(' / ')[0]}` : 'Iniciar Mi Proyecto Premium'}</span>
            </button>

            {isDemoMode ? (
              <button
                onClick={() => {
                  onSelectSector('nexor')
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold text-xs sm:text-sm transition-all"
              >
                Volver a la Agencia
              </button>
            ) : (
              <a
                href="#explore-sectors"
                className="w-full sm:w-auto px-7 py-4 rounded-xl border border-white/10 hover:bg-white/5 text-white font-bold text-xs sm:text-sm transition-all flex items-center justify-center gap-1.5"
              >
                <span>Probar Demos en Vivo</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          {/* Subtext info */}
          <p className="text-white/30 text-[11px] uppercase tracking-wider font-semibold">
            Consulta Estratégica Sin Costo • Entrega en 8 Días Garantizados
          </p>
        </div>

      </div>
    </section>
  )
}
