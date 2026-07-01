import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ChevronDown, HelpCircle } from 'lucide-react'
import { SectorConfig } from '../lib/types'

interface FAQSectionProps {
  activeSector: SectorConfig
}

export default function FAQSection({ activeSector }: FAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  const handleContact = () => {
    const message = encodeURIComponent(activeSector.whatsappMessage)
    window.open(`https://wa.me/573002831004?text=${message}`, '_blank')
  }

  return (
    <section
      id="faq"
      className="py-24 px-4 transition-colors duration-700 relative overflow-hidden"
      style={{ backgroundColor: activeSector.colors.secondary }}
    >
      <div className="max-w-4xl mx-auto relative z-10">
        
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
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Resolución de Inquietudes</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-display tracking-tight text-white mb-4"
          >
            Preguntas <span style={{ color: activeSector.colors.accent }}>Frecuentes</span>
          </motion.h2>
          
          <p className="text-white/60 text-sm md:text-base">
            Todo lo que necesitas saber sobre el servicio para <span style={{ color: activeSector.colors.accent }} className="font-semibold">{activeSector.name.split(' / ')[0]}</span>.
          </p>
        </div>

        {/* FAQ list */}
        <div className="space-y-4">
          {activeSector.faqs.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={index}
                className="rounded-2xl border transition-all duration-300 overflow-hidden"
                style={{ 
                  borderColor: isOpen ? `${activeSector.colors.accent}30` : 'rgba(255, 255, 255, 0.05)',
                  backgroundColor: `${activeSector.colors.primary}60`
                }}
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full py-5 px-6 flex items-center justify-between text-left focus:outline-none"
                >
                  <span className="text-sm md:text-base font-semibold text-white pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className="w-5 h-5 flex-shrink-0 transition-transform duration-300"
                    style={{ 
                      color: isOpen ? activeSector.colors.accent : 'rgba(255, 255, 255, 0.4)',
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)'
                    }}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-6 pb-6 pt-1 border-t border-white/5 text-xs md:text-sm text-white/60 leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>

        {/* WhatsApp Callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12 space-y-4"
        >
          <p className="text-white/40 text-xs uppercase tracking-widest font-bold">
            ¿Tienes otra pregunta sobre tu proyecto?
          </p>
          <button
            onClick={handleContact}
            className="px-6 py-3 rounded-xl text-xs font-bold transition-all hover:scale-[1.02]"
            style={{ 
              backgroundColor: activeSector.colors.accent, 
              color: activeSector.colors.primary === '#050212' || activeSector.colors.primary === '#03001e' ? '#000000' : activeSector.colors.primary
            }}
          >
            Preguntar por WhatsApp
          </button>
        </motion.div>

      </div>
    </section>
  )
}
