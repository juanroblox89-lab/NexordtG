import { motion } from 'motion/react'
import { FileSearch, Sparkles, Code2, Rocket, ArrowRight } from 'lucide-react'

export default function WorkProcess() {
  const steps = [
    {
      num: '01',
      title: 'Auditoría & Copywriting',
      duration: 'Días 1-2',
      description: 'Analizamos tu competencia y redactamos la estructura persuasiva de tu landing page (copywriting) enfocada en capturar prospectos calificados.',
      icon: FileSearch,
      color: 'from-cyan-400 to-blue-500'
    },
    {
      num: '02',
      title: 'Diseño UI/UX Premium',
      duration: 'Días 3-4',
      description: 'Creamos un diseño único y minimalista de alto impacto visual (en base a tu marca) sin usar plantillas aburridas de internet.',
      icon: Sparkles,
      color: 'from-blue-500 to-purple-500'
    },
    {
      num: '03',
      title: 'Ingeniería en Código Puro',
      duration: 'Días 5-7',
      description: 'Traducimos el diseño aprobado a código puro optimizado (React + Tailwind CSS), garantizando la máxima velocidad y seguridad del servidor.',
      icon: Code2,
      color: 'from-purple-500 to-pink-500'
    },
    {
      num: '04',
      title: 'Integración & Lanzamiento',
      duration: 'Día 8',
      description: 'Conectamos bases de datos, APIs de mensajería (WhatsApp/Email), optimizamos el SEO y desplegamos tu sitio web para empezar a captar ventas.',
      icon: Rocket,
      color: 'from-pink-500 to-orange-400'
    }
  ]

  return (
    <section id="process" className="py-24 px-4 bg-[#050212] relative overflow-hidden border-b border-white/5">
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs uppercase font-bold tracking-widest text-purple-400 mb-2"
          >
            Nuestra Metodología Pro
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-display tracking-tight text-white mb-4"
          >
            Tu Web Lista en <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent font-black">Solo 8 Días</span>
          </motion.h2>
          <p className="text-white/60 max-w-xl mx-auto text-sm md:text-base">
            Diseñamos un flujo ágil y altamente refinado para entregarte un producto estelar sin retrasos y con máxima transparencia técnica.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {/* Decorative connector line for desktop */}
          <div className="hidden lg:block absolute top-[68px] left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-orange-500/20 -z-10" />

          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="p-6 rounded-2xl bg-white/[0.01] border border-white/5 hover:border-white/10 transition-all duration-300 relative group flex flex-col justify-between"
              >
                <div>
                  {/* Step Header */}
                  <div className="flex justify-between items-center mb-6">
                    <div className="w-11 h-11 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white group-hover:text-cyan-400 transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold px-2 py-1 bg-white/5 border border-white/10 rounded-full text-white/50 group-hover:text-white/80 transition-colors">
                      {step.duration}
                    </span>
                  </div>

                  {/* Step Number */}
                  <div className={`text-4xl font-black font-display bg-gradient-to-r ${step.color} bg-clip-text text-transparent mb-2`}>
                    {step.num}
                  </div>

                  {/* Content */}
                  <h3 className="text-base font-bold font-display text-white mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs leading-relaxed text-white/60">
                    {step.description}
                  </p>
                </div>

                {/* Animated indicator inside */}
                {index < 3 && (
                  <div className="hidden lg:flex items-center justify-center absolute -right-3.5 top-[58px] z-20 w-7 h-7 rounded-full bg-[#050212] border border-white/5">
                    <ArrowRight className="w-3.5 h-3.5 text-white/20 group-hover:text-white/60 transition-colors" />
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
