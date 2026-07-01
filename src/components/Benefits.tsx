import { motion } from 'motion/react'
import { Rocket, ShieldAlert, HeartHandshake, Eye, BarChart3, Zap } from 'lucide-react'

export default function Benefits() {
  const list = [
    {
      title: 'Conversión Optimizada',
      description: 'Cada botón, bloque de texto y formulario está posicionado mediante principios probados de neuro-diseño para disparar tus contactos.',
      icon: BarChart3,
      color: '#00d4ff'
    },
    {
      title: 'Carga en Milisegundos',
      description: 'El 40% de los usuarios abandona una web que tarda más de 3 segundos en cargar. Las nuestras cargan en menos de 0.5 segundos.',
      icon: Zap,
      color: '#a855f7'
    },
    {
      title: 'Visibilidad de Marca Premium',
      description: 'Garantizamos que si alguien hace una captura de tu web, se verá como una startup SaaS de Silicon Valley de primer nivel.',
      icon: Eye,
      color: '#3b82f6'
    },
    {
      title: 'Acompañamiento Estratégico',
      description: 'No somos simples programadores. Te ayudamos a estructurar tu oferta, definir tus títulos ganadores y captar prospectos calificados.',
      icon: HeartHandshake,
      color: '#22c55e'
    },
    {
      title: 'Seguridad Blindada',
      description: 'Desarrollo en código puro React sin plugins vulnerables ni actualizaciones constantes que puedan tumbar o hackear tu sitio web.',
      icon: ShieldAlert,
      color: '#ef4444'
    },
    {
      title: 'Escalabilidad Garantizada',
      description: 'Nuestra arquitectura serverless soporta miles de visitas concurrentes sin caídas y sin pagar costosos planes de hosting tradicionales.',
      icon: Rocket,
      color: '#eab308'
    }
  ]

  return (
    <section id="benefits" className="py-24 px-4 bg-[#03001e] border-b border-white/5 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase font-bold tracking-widest text-cyan-400 mb-2"
          >
            Ventajas Competitivas
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-display tracking-tight text-white mb-4"
          >
            Por Qué Tu Negocio Necesita <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">Ingeniería</span>
          </motion.h2>
          <p className="text-white/60 max-w-xl mx-auto text-sm md:text-base">
            Diseñamos estructuras digitales de alto rendimiento que incrementan tus ventas, automatizan tus procesos y proyectan máxima seriedad.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div 
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 border border-white/10 transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${item.color}15`, color: item.color }}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold font-display text-white mb-2 group-hover:text-cyan-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-white/60">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
