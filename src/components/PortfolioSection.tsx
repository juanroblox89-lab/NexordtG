import { motion } from 'motion/react'
import { ArrowRight, Sparkles, Star } from 'lucide-react'
import { SectorConfig } from '../lib/types'

interface PortfolioSectionProps {
  activeSector: SectorConfig
}

export default function PortfolioSection({ activeSector }: PortfolioSectionProps) {
  
  // Custom portfolio showcase showcasing the diversity of our web engineering
  const portfolioCases = [
    {
      title: 'Odontología Estética Ruiz',
      category: 'Clínica Dental',
      metric: 'Conversión: 14.2%',
      color: '#00f5d4',
      badge: '🦷'
    },
    {
      title: 'Restaurante Criterión',
      category: 'Alta Cocina',
      metric: 'Reservas +120%',
      color: '#ff9f1c',
      badge: '🍕'
    },
    {
      title: 'Iron Gym Medellín',
      category: 'Gimnasio & Fitness',
      metric: 'Leads x4 en 30 días',
      color: '#ccff00',
      badge: '🏋️'
    },
    {
      title: 'Estrategia Jurídica S.A.',
      category: 'Asesoría Legal',
      metric: 'Cero rebote móvil',
      color: '#dfb76c',
      badge: '⚖️'
    }
  ]

  const handleContact = () => {
    const textMessage = `Hola NexorDT, quiero conocer más proyectos y ver ejemplos reales.`
    window.open(`https://wa.me/573002831004?text=${encodeURIComponent(textMessage)}`, '_blank')
  }

  return (
    <section
      id="portfolio"
      className="py-24 px-4 transition-colors duration-700 relative overflow-hidden"
      style={{ backgroundColor: activeSector.colors.primary }}
    >
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4"
            style={{ 
              backgroundColor: `${activeSector.colors.accent}15`, 
              color: activeSector.colors.accent 
            }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Casos Reales con Datos Reales</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-display tracking-tight text-white mb-4"
          >
            Nuestros Casos de <span style={{ color: activeSector.colors.accent }}>Alto Impacto</span>
          </motion.h2>
          
          <p className="text-white/60 max-w-xl mx-auto text-sm md:text-base">
            Diseñamos experiencias digitales memorables que no solo lucen estelares, sino que duplican las ventas reales de nuestros clientes.
          </p>
        </div>

        {/* Portfolio Showcase Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {portfolioCases.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="group p-6 rounded-2xl border bg-white/[0.01] hover:bg-white/[0.02] transition-all duration-300 flex flex-col justify-between h-56 relative overflow-hidden"
              style={{ 
                borderColor: 'rgba(255, 255, 255, 0.05)',
              }}
            >
              {/* Subtle hover color trace */}
              <div 
                className="absolute -right-10 -bottom-10 w-24 h-24 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-300 blur-xl"
                style={{ backgroundColor: item.color }}
              />

              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-2xl">{item.badge}</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white/5 border border-white/10 text-white/50">
                    {item.category}
                  </span>
                </div>
                <div>
                  <h3 className="text-sm font-bold font-display text-white group-hover:text-cyan-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-white/50 mt-1 font-semibold" style={{ color: item.color }}>
                    {item.metric}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/5 text-[10px] text-white/40 font-semibold uppercase tracking-wider flex items-center justify-between">
                <span>Ingeniería Nexor</span>
                <Star className="w-3.5 h-3.5 fill-current" style={{ color: item.color }} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Callout */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <button
            onClick={handleContact}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold transition-all border border-white/10 text-white hover:bg-white/5"
          >
            <span>Ver Más Proyectos en WhatsApp</span>
            <ArrowRight className="w-4 h-4" style={{ color: activeSector.colors.accent }} />
          </button>
        </motion.div>

      </div>
    </section>
  )
}
