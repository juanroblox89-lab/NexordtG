import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Check, ArrowRight, Star, ShieldCheck, Zap, Heart } from 'lucide-react'
import { SectorConfig } from '../lib/types'

interface PricingSectionProps {
  activeSector: SectorConfig
}

export default function PricingSection({ activeSector }: PricingSectionProps) {
  const isDemoMode = activeSector.id !== 'nexor'

  // Standard Agency Web Development Pricing Plans
  const agencyPlans = [
    {
      name: 'Plan Base (Presencia)',
      price: '$240,000 COP',
      desc: 'Perfecto para marcas personales o micro-negocios que buscan iniciar con solidez.',
      features: [
        '1 Sección Completa (One-Page)',
        'Diseño Adaptable Móvil (Pristino)',
        'Formulario de Contacto Básico',
        'Entrega en 3 Días Hábiles',
        'Soporte Técnico por 30 Días',
        'SSL Gratuito Incluido'
      ],
      isPopular: false,
      cta: 'Iniciar Plan Base'
    },
    {
      name: 'Plan Intermedio (Crecimiento)',
      price: '$590,000 COP',
      desc: 'Ideal para pymes que desean posicionar servicios específicos de forma visual.',
      features: [
        '4 Secciones en una sola página',
        'Copywriting Persuasivo Profesional',
        'Integración a WhatsApp Directa',
        'Velocidad de Carga Optimizada',
        'Entrega en 5-7 Días Hábiles',
        'Soporte Técnico por 90 Días',
        'Google Analytics Configurado'
      ],
      isPopular: true,
      cta: 'Iniciar Plan Crecimiento'
    },
    {
      name: 'Plan Premium (Key in Hand)',
      price: '$1,390,000 COP',
      desc: 'Nuestra obra maestra. El estándar de oro para negocios que compiten al más alto nivel.',
      features: [
        'Secciones Ilimitadas (Multi-Page)',
        'Código Puro React + Tailwind CSS',
        'Base de Datos Integrada en la nube',
        'Filtros de Datos Interactivos',
        'Despliegue Serverless en Vercel',
        'Soporte Técnico por 180 Días',
        'Optimización SEO y Velocidad 100/100'
      ],
      isPopular: false,
      cta: 'Iniciar Plan Premium'
    }
  ]

  // Sector Specific Simulated Offerings
  const sectorOfferings: Record<string, Array<{ name: string; price: string; desc: string; features: string[]; isPopular: boolean; cta: string }>> = {
    dentist: [
      {
        name: 'Limpieza e Higiene Pro',
        price: '$120,000 COP',
        desc: 'Remoción profunda de sarro con ultrasonido y pulido de alta frecuencia.',
        features: ['Limpieza ultrasónica', 'Fisioterapia oral', 'Radiografía panorámica de diagnóstico', 'Profilaxis profesional'],
        isPopular: false,
        cta: 'Reservar Cita'
      },
      {
        name: 'Diseño de Sonrisa Digital',
        price: 'Cotización Previa',
        desc: 'Simulación digital en 3D para proyectar tus carillas perfectas sin dolor.',
        features: ['Mockup 3D personalizado', 'Estudio estético facial', 'Alineación de encías asistida', 'Garantía estética total'],
        isPopular: true,
        cta: 'Agendar Consulta de Diseño'
      },
      {
        name: 'Ortodoncia Invisible',
        price: 'Financiación Directa',
        desc: 'Alineadores invisibles de última generación. Sin brackets, cómodo y rápido.',
        features: ['Escaneo intraoral 3D', 'Alineadores cómodos removibles', 'Citas de control mensuales', 'Retenedores incluidos'],
        isPopular: false,
        cta: 'Evaluar Mi Caso'
      }
    ],
    restaurant: [
      {
        name: 'Menú Degustación (Pasos)',
        price: '$180,000 COP',
        desc: 'Un recorrido de 7 tiempos diseñado por nuestro Chef Ejecutivo con ingredientes locales.',
        features: ['7 Tiempos del chef', 'Maridaje premium opcional', 'Explicación técnica en mesa', 'Mesa preferencial garantizada'],
        isPopular: true,
        cta: 'Reservar Menú Degustación'
      },
      {
        name: 'Cena de Gala Privada',
        price: 'Precio a Medida',
        desc: 'Alquiler de salón exclusivo con menú y servicio de meseros personalizados.',
        features: ['Salón privado decorado', 'Menú personalizado a elección', 'Coctelería de autor ilimitada', 'Música ambiental en vivo'],
        isPopular: false,
        cta: 'Cotizar Evento'
      },
      {
        name: 'Almuerzo Ejecutivo Ejecutivo',
        price: '$45,000 COP',
        desc: 'Una opción balanceada y gourmet para tus almuerzos corporativos de negocios.',
        features: ['Plato fuerte de autor', 'Bebida artesanal de la casa', 'Postre especial del día', 'Servicio rápido (<15 min)'],
        isPopular: false,
        cta: 'Reservar Almuerzo'
      }
    ],
    gym: [
      {
        name: 'Membresía Mensual Basic',
        price: '$110,000 COP',
        desc: 'Acceso a zona de fuerza y máquinas cardiovasculares de última generación.',
        features: ['Acceso ilimitado sedes base', 'Zona de musculación completa', 'Casillero gratuito del día', 'Valoración física básica'],
        isPopular: false,
        cta: 'Comprar Pase Mensual'
      },
      {
        name: 'Membresía VIP Plus',
        price: '$190,000 COP',
        desc: 'El plan definitivo. Accede a todas las clases grupales, zonas húmedas y asesoría.',
        features: ['Acceso ilimitado 24/7 todas sedes', 'Todas las clases de HIIT y Cross', 'Zona húmeda (Sauna / Jacuzzi)', 'Asesoría nutricional quincenal'],
        isPopular: true,
        cta: 'Unirme a VIP Plus'
      },
      {
        name: 'Entrenamiento Elite 1-a-1',
        price: '$450,000 COP',
        desc: 'Asignación de un deportista olímpico o preparador certificado de forma exclusiva.',
        features: ['Entrenador personal asignado', 'Diseño biomecánico individual', 'Seguimiento por app móvil', 'Bebidas de hidratación gratis'],
        isPopular: false,
        cta: 'Reservar Entrenador'
      }
    ]
  }

  // Fallback plans for other sectors to avoid missing data, customized dynamically
  const getSimulatedPlans = () => {
    const defaultCTA = activeSector.ctaText
    return [
      {
        name: 'Servicio Estándar',
        price: 'Ver Tarifas',
        desc: `Nuestra solución básica de alta calidad para el sector de ${activeSector.name.split(' / ')[0]}.`,
        features: [
          'Garantía de calidad profesional',
          'Atención ágil por especialistas',
          'Instalaciones de primer nivel',
          'Acompañamiento post-servicio'
        ],
        isPopular: false,
        cta: defaultCTA
      },
      {
        name: 'Experiencia Premium VIP',
        price: 'Suscripción / Plan',
        desc: `La alternativa preferida por nuestros clientes más exigentes. Máximo confort.`,
        features: [
          'Prioridad absoluta de atención',
          'Canal de comunicación 24/7',
          'Seguimiento hiper-personalizado',
          'Garantía total de satisfacción'
        ],
        isPopular: true,
        cta: defaultCTA
      },
      {
        name: 'Plan Completo Corporativo',
        price: 'Cotizar Ahora',
        desc: `Ideal para empresas, grupos o familias que requieren un paquete integral a medida.`,
        features: [
          'Estructuración a medida',
          'Descuentos grupales preferenciales',
          'Auditoría y soporte continuo',
          'Contrato de servicio formal'
        ],
        isPopular: false,
        cta: defaultCTA
      }
    ]
  }

  const activePlans = isDemoMode 
    ? (sectorOfferings[activeSector.id] || getSimulatedPlans()) 
    : agencyPlans

  const handleCTA = (planName: string) => {
    const textMessage = isDemoMode
      ? `Hola, me gustaría agendar una cita o cotizar el servicio "${planName}" para la demo de ${activeSector.name}.`
      : `Hola NexorDT, quiero cotizar el plan "${planName}" para diseñar mi landing page de alto impacto.`
    
    window.open(`https://wa.me/573002831004?text=${encodeURIComponent(textMessage)}`, '_blank')
  }

  return (
    <section 
      id="pricing" 
      className="py-24 px-4 transition-colors duration-700 relative overflow-hidden"
      style={{ backgroundColor: activeSector.colors.secondary }}
    >
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase font-bold tracking-widest text-cyan-400 mb-2"
            style={{ color: activeSector.colors.accent }}
          >
            {isDemoMode ? 'Portafolio de Servicios y Procedimientos' : 'Presupuestos Transparentes'}
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-display tracking-tight text-white mb-4"
          >
            {isDemoMode ? (
              <>Servicios & <span style={{ color: activeSector.colors.accent }}>Tarifas de Referencia</span></>
            ) : (
              <>Planes de Precios <span style={{ color: activeSector.colors.accent }}>Transparentes</span></>
            )}
          </motion.h2>
          <p className="text-white/60 max-w-xl mx-auto text-sm md:text-base">
            {isDemoMode ? (
              `Conoce cómo mostramos las especialidades de tu negocio de forma clara, estética y orientada a la conversión.`
            ) : (
              'Inversiones lógicas con retornos exponenciales. Encuentra el nivel ideal para el crecimiento de tu marca comercial.'
            )}
          </p>
        </div>

        {/* Pricing/Offerings Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {activePlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-6 rounded-3xl border transition-all duration-300 relative group flex flex-col justify-between"
              style={{ 
                borderColor: plan.isPopular ? activeSector.colors.accent : 'rgba(255,255,255,0.05)',
                backgroundColor: `${activeSector.colors.primary}90`,
                boxShadow: plan.isPopular ? `0 10px 30px -10px ${activeSector.colors.accent}20` : undefined
              }}
            >
              {plan.isPopular && (
                <div 
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest text-black"
                  style={{ backgroundColor: activeSector.colors.accent }}
                >
                  RECOMENDADO
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-bold font-display text-white">{plan.name}</h3>
                  <p className="text-xs text-white/50 mt-1">{plan.desc}</p>
                </div>

                <div className="py-4 border-t border-b border-white/5">
                  <p className="text-2xl font-black font-display text-white" style={{ color: activeSector.colors.accent }}>
                    {plan.price}
                  </p>
                  <p className="text-[10px] text-white/40 uppercase font-bold tracking-wider mt-1">IVA / Pago único</p>
                </div>

                <ul className="space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5 text-xs text-white/70">
                      <Check className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: activeSector.colors.accent }} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <button
                  onClick={() => handleCTA(plan.name)}
                  className="w-full py-3.5 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-2"
                  style={{ 
                    backgroundColor: plan.isPopular ? activeSector.colors.accent : 'rgba(255, 255, 255, 0.05)', 
                    color: plan.isPopular 
                      ? (activeSector.colors.primary === '#050212' || activeSector.colors.primary === '#03001e' ? '#000000' : activeSector.colors.primary) 
                      : '#ffffff',
                    border: plan.isPopular ? undefined : '1px solid rgba(255, 255, 255, 0.1)'
                  }}
                >
                  <span>{plan.cta}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Comparison Matrix for Agency only */}
        {!isDemoMode && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 rounded-2xl border border-white/5 overflow-hidden backdrop-blur-md"
            style={{ backgroundColor: `${activeSector.colors.primary}60` }}
          >
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="bg-white/5 border-b border-white/10 text-white/70 font-bold">
                    <th className="px-6 py-4">Matriz de Características</th>
                    <th className="px-6 py-4 text-center">Plan Base</th>
                    <th className="px-6 py-4 text-center text-cyan-400">Plan Crecimiento</th>
                    <th className="px-6 py-4 text-center">Plan Premium</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-white/60">
                  <tr>
                    <td className="px-6 py-4 font-bold text-white">Stack Tecnológico</td>
                    <td className="px-6 py-4 text-center">HTML5 / CSS Puro</td>
                    <td className="px-6 py-4 text-center text-cyan-400 font-semibold">React + Tailwind</td>
                    <td className="px-6 py-4 text-center">React + Serverless DB</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-bold text-white">Tiempo de Entrega</td>
                    <td className="px-6 py-4 text-center">3 Días</td>
                    <td className="px-6 py-4 text-center text-cyan-400 font-semibold">5-7 Días</td>
                    <td className="px-6 py-4 text-center">8 Días Garantizados</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-bold text-white">Base de Datos</td>
                    <td className="px-6 py-4 text-center">✕ No Incluye</td>
                    <td className="px-6 py-4 text-center text-cyan-400 font-semibold">✕ No Incluye</td>
                    <td className="px-6 py-4 text-center">✓ Firebase Realtime</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 font-bold text-white">Soporte Técnico</td>
                    <td className="px-6 py-4 text-center">30 Días</td>
                    <td className="px-6 py-4 text-center text-cyan-400 font-semibold">90 Días</td>
                    <td className="px-6 py-4 text-center">180 Días</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

      </div>
    </section>
  )
}
