import { motion } from 'motion/react'
import { 
  Stethoscope, 
  Utensils, 
  Dumbbell, 
  Scale, 
  Building2, 
  Scissors, 
  Hotel, 
  Car, 
  ShoppingBag, 
  GraduationCap, 
  Sparkles,
  ArrowRight,
  MonitorCheck
} from 'lucide-react'
import { SectorConfig } from '../lib/types'
import { sectorsData } from '../lib/data'

interface SectorSelectorProps {
  activeSector: SectorConfig
  onSelectSector: (id: string) => void
}

export default function SectorSelector({ activeSector, onSelectSector }: SectorSelectorProps) {
  
  // Mapping of sectors to minimal vector SVGs
  const sectorIcons: Record<string, any> = {
    dentist: Stethoscope,
    restaurant: Utensils,
    gym: Dumbbell,
    lawyer: Scale,
    realestate: Building2,
    barber: Scissors,
    hotel: Hotel,
    car: Car,
    ecommerce: ShoppingBag,
    academy: GraduationCap,
  }

  const handleSectorChange = (id: string) => {
    onSelectSector(id)
    // Smoothly scroll to top so the user can experience the fully transformed hero section
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section id="explore-sectors" className="py-24 px-4 bg-[#050212] relative overflow-hidden border-t border-b border-white/5">
      {/* Background neon dots and ambient aura */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e1b4b_1px,transparent_1px)] [background-size:16px_16px] opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs text-purple-400 mb-4"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Simulador de Negocio en Tiempo Real</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-display tracking-tight text-white mb-4"
          >
            Explora Tu Sector en <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent font-black">Tiempo Real</span>
          </motion.h2>
          <p className="text-white/60 max-w-xl mx-auto text-sm md:text-base">
            No imagines cómo quedará tu web. Haz clic en tu industria abajo y mira cómo <span className="text-cyan-400 font-semibold">todo nuestro sitio</span> muta instantáneamente con su paleta de colores, servicios y testimonios finales.
          </p>
        </div>

        {/* Dynamic Selector Bento Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {Object.values(sectorsData)
            .filter((sec) => sec.id !== 'nexor') // Only list demo sectors
            .map((sec, index) => {
              const IconComponent = sectorIcons[sec.id] || Sparkles
              const isSelected = activeSector.id === sec.id

              return (
                <motion.button
                  key={sec.id}
                  onClick={() => handleSectorChange(sec.id)}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className={`relative p-5 rounded-xl border text-left transition-all group flex flex-col justify-between h-44 ${
                    isSelected
                      ? 'bg-gradient-to-br shadow-xl shadow-cyan-500/5'
                      : 'bg-white/[0.02] border-white/5 hover:border-white/20 hover:bg-white/[0.04]'
                  }`}
                  style={{
                    borderColor: isSelected ? sec.colors.accent : 'rgba(255, 255, 255, 0.05)',
                    background: isSelected 
                      ? `linear-gradient(135deg, ${sec.colors.secondary}f0, ${sec.colors.primary}f5)` 
                      : undefined
                  }}
                >
                  {/* Glowing background aura on hover */}
                  <div 
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl rounded-xl pointer-events-none -z-10"
                    style={{ background: `radial-gradient(circle, ${sec.colors.accent}15 0%, transparent 70%)` }}
                  />

                  {/* Icon & Label */}
                  <div>
                    <div 
                      className="w-10 h-10 rounded-lg flex items-center justify-center border transition-transform duration-300 group-hover:scale-105"
                      style={{ 
                        backgroundColor: isSelected ? `${sec.colors.accent}15` : 'rgba(255,255,255,0.03)',
                        borderColor: isSelected ? `${sec.colors.accent}40` : 'rgba(255,255,255,0.08)',
                        color: isSelected ? sec.colors.accent : 'rgba(255,255,255,0.6)'
                      }}
                    >
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h3 className="text-sm font-bold font-display text-white mt-4 tracking-tight">
                      {sec.name.split(' / ')[0]}
                    </h3>
                  </div>

                  {/* Call-to-action link at bottom */}
                  <div className="flex items-center justify-between text-[11px] font-semibold mt-4">
                    <span 
                      style={{ color: isSelected ? sec.colors.text : 'rgba(255, 255, 255, 0.4)' }}
                      className="group-hover:translate-x-0.5 transition-transform"
                    >
                      {isSelected ? 'Demo Activa' : 'Probar Demo'}
                    </span>
                    {isSelected ? (
                      <MonitorCheck className="w-3.5 h-3.5" style={{ color: sec.colors.accent }} />
                    ) : (
                      <ArrowRight className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 transition-all group-hover:translate-x-1" style={{ color: sec.colors.accent }} />
                    )}
                  </div>
                </motion.button>
              )
            })}
        </div>

        {/* Global Return to Agency Trigger */}
        {activeSector.id !== 'nexor' && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 text-center"
          >
            <button
              onClick={() => handleSectorChange('nexor')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-white/80 hover:bg-white/10 hover:text-white transition-all shadow-lg"
            >
              <span>Regresar a la Web de Agencia NexorDT</span>
              <ArrowRight className="w-4 h-4 text-cyan-400" />
            </button>
          </motion.div>
        )}
      </div>
    </section>
  )
}
