import { motion } from 'motion/react'
import { Star, MessageSquare } from 'lucide-react'
import { SectorConfig } from '../lib/types'

interface TestimonialsSectionProps {
  activeSector: SectorConfig
}

export default function TestimonialsSection({ activeSector }: TestimonialsSectionProps) {
  const isDemoMode = activeSector.id !== 'nexor'

  return (
    <section
      id="testimonials"
      className="py-24 px-4 transition-colors duration-700 relative overflow-hidden"
      style={{ backgroundColor: activeSector.colors.primary }}
    >
      {/* Soft ambient lighting */}
      <div 
        className="absolute top-0 left-0 w-96 h-96 rounded-full blur-[130px] pointer-events-none opacity-10 transition-colors duration-700"
        style={{ backgroundColor: activeSector.colors.accent }}
      />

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
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Casos de Éxito Reales</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-display tracking-tight text-white mb-4"
          >
            Opiniones de Quienes <span style={{ color: activeSector.colors.accent }}>Confían en Nosotros</span>
          </motion.h2>
          
          <p className="text-white/60 max-w-xl mx-auto text-sm md:text-base">
            Descubre los testimonios de negocios en el sector de <span style={{ color: activeSector.colors.accent }} className="font-semibold">{activeSector.name.split(' / ')[0]}</span> que han llevado sus ventas al siguiente nivel.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {activeSector.testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-white/[0.01] border transition-all duration-300 flex flex-col justify-between"
              style={{ 
                borderColor: `${activeSector.colors.accent}12`,
                backgroundColor: `${activeSector.colors.secondary}a0`
              }}
            >
              <div>
                {/* Star Ratings */}
                <div className="flex gap-1 mb-4 text-[#e07a5f]">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star 
                      key={i} 
                      className="w-4 h-4 fill-current" 
                      style={{ color: activeSector.colors.accent }} 
                    />
                  ))}
                </div>

                {/* Quote copy */}
                <p className="text-white/80 text-sm italic leading-relaxed mb-6">
                  "{testimonial.quote}"
                </p>
              </div>

              {/* Author metadata */}
              <div className="flex items-center gap-3">
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs"
                  style={{ 
                    backgroundColor: `${activeSector.colors.accent}15`, 
                    color: activeSector.colors.accent 
                  }}
                >
                  {testimonial.avatarInitials || 'UX'}
                </div>
                <div>
                  <p className="font-bold text-xs text-white leading-tight">
                    {testimonial.name}
                  </p>
                  <p className="text-[10px] text-white/40 mt-0.5">
                    {testimonial.role} • {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Trust Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-16 pt-16 border-t border-white/5"
        >
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-black font-display text-white mb-1">
              4.9⭐
            </p>
            <p className="text-xs text-white/50 uppercase tracking-widest font-semibold">
              Satisfacción General
            </p>
          </div>
          <div className="text-center">
            <p className="text-3xl md:text-4xl font-black font-display text-white mb-1">
              150+
            </p>
            <p className="text-xs text-white/50 uppercase tracking-widest font-semibold">
              Negocios Desplegados
            </p>
          </div>
          <div className="text-center col-span-2 md:col-span-1">
            <p className="text-3xl md:text-4xl font-black font-display text-white mb-1">
              99.9%
            </p>
            <p className="text-xs text-white/50 uppercase tracking-widest font-semibold">
              Tiempo de Actividad
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
