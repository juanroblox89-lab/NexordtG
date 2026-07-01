import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { AlertCircle, CheckCircle2, Award, Zap, TrendingUp, Smartphone, ShieldCheck } from 'lucide-react'

export default function BeforeAfter() {
  const [activeTab, setActiveTab] = useState<'after' | 'before'>('after')

  const metrics = {
    before: {
      loadTime: '8.2s',
      conversion: '2.1%',
      mobileScore: '38/100',
      bounceRate: '68%',
      tech: 'Plantilla WordPress Genérica',
      leads: 'Formulario roto / Cero base de datos'
    },
    after: {
      loadTime: '0.4s',
      conversion: '14.8%',
      mobileScore: '99/100',
      bounceRate: '12%',
      tech: 'React + Tailwind + Edge API',
      leads: 'Firebase Realtime DB + Alertas WhatsApp'
    }
  }

  return (
    <section id="before-after" className="py-24 px-4 bg-[#03001e] relative overflow-hidden border-t border-white/5">
      {/* Decorative subtle ambient lights */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-xs text-cyan-400 mb-4"
          >
            <Award className="w-3.5 h-3.5" />
            <span>Auditoría de Conversión Real</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold font-display tracking-tight text-white mb-4"
          >
            La Diferencia Entre Existir y <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Convertir</span>
          </motion.h2>
          <p className="text-white/60 max-w-xl mx-auto text-sm md:text-base">
            Compara el rendimiento de un sitio web tradicional lento contra nuestra ingeniería de conversión premium de nivel de Silicon Valley.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex justify-center mb-10">
          <div className="bg-white/5 p-1 rounded-xl border border-white/10 flex gap-2">
            <button
              onClick={() => setActiveTab('after')}
              className={`px-6 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'after'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/10'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              Ingeniería NexorDT
            </button>
            <button
              onClick={() => setActiveTab('before')}
              className={`px-6 py-2.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2 ${
                activeTab === 'before'
                  ? 'bg-red-500/20 border border-red-500/30 text-red-400 shadow-lg'
                  : 'text-white/50 hover:text-white'
              }`}
            >
              <AlertCircle className="w-3.5 h-3.5" />
              Web Tradicional Lenta
            </button>
          </div>
        </div>

        {/* Dynamic Display Grid */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Comparative Metrics Panel */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-lg font-bold font-display uppercase tracking-widest text-white/50">
              Métricas Clave de Rendimiento
            </h3>

            <div className="space-y-4">
              {/* Load Time Metric */}
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-cyan-500/10 text-cyan-400">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-white/40">Tiempo de Carga</p>
                    <p className="text-sm font-semibold text-white">Velocidad del Servidor</p>
                  </div>
                </div>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeTab}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className={`text-2xl font-black font-display ${activeTab === 'after' ? 'text-cyan-400' : 'text-red-400'}`}
                  >
                    {activeTab === 'after' ? metrics.after.loadTime : metrics.before.loadTime}
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* Conversion Metric */}
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-white/40">Tasa de Conversión</p>
                    <p className="text-sm font-semibold text-white">Retorno de Inversión (ROI)</p>
                  </div>
                </div>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeTab}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className={`text-2xl font-black font-display ${activeTab === 'after' ? 'text-green-400' : 'text-red-400'}`}
                  >
                    {activeTab === 'after' ? metrics.after.conversion : metrics.before.conversion}
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* Mobile Score Metric */}
              <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-[10px] uppercase font-bold tracking-widest text-white/40">PageSpeed Móviles</p>
                    <p className="text-sm font-semibold text-white">Optimización Biométrica</p>
                  </div>
                </div>
                <AnimatePresence mode="wait">
                  <motion.p
                    key={activeTab}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className={`text-2xl font-black font-display ${activeTab === 'after' ? 'text-cyan-400' : 'text-red-400'}`}
                  >
                    {activeTab === 'after' ? metrics.after.mobileScore : metrics.before.mobileScore}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Interactive Screen Preview Container */}
          <div className="lg:col-span-7">
            <div className="relative rounded-2xl border border-white/10 bg-black/40 overflow-hidden shadow-2xl backdrop-blur-md">
              {/* Fake Browser Top Bar */}
              <div className="bg-white/[0.03] border-b border-white/10 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-500/40" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/40" />
                  <span className="w-3 h-3 rounded-full bg-green-500/40" />
                </div>
                <div className="bg-white/5 border border-white/5 text-[10px] font-sans px-4 py-1 rounded-md text-white/40 tracking-wider">
                  {activeTab === 'after' ? 'https://tu-sitio-premium.com' : 'http://antiguo-template-lento.net'}
                </div>
                <div className="w-6" />
              </div>

              {/* Simulated Web Viewport */}
              <div className="p-8 min-h-[340px] flex flex-col justify-between relative">
                <AnimatePresence mode="wait">
                  {activeTab === 'after' ? (
                    <motion.div
                      key="after-visual"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6"
                    >
                      {/* Premium Header */}
                      <div className="flex justify-between items-center pb-4 border-b border-white/5">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 bg-gradient-to-r from-cyan-400 to-blue-500 rounded" />
                          <span className="font-display font-bold text-sm text-white">MarcaPremium</span>
                        </div>
                        <div className="flex gap-4 text-[10px] font-semibold text-white/50 uppercase">
                          <span>Servicios</span>
                          <span>Precios</span>
                          <span>Contacto</span>
                        </div>
                      </div>

                      {/* Premium Body */}
                      <div className="space-y-3">
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-[9px] font-bold text-cyan-400 tracking-wider uppercase">
                          Lanzamiento Exclusivo
                        </span>
                        <h4 className="text-2xl font-bold font-display text-white max-w-lg leading-tight">
                          Revoluciona el Crecimiento de tu Negocio con un Solo Clic.
                        </h4>
                        <p className="text-xs text-white/60 max-w-md leading-relaxed">
                          La velocidad extrema y la persuasión de primer nivel se unen para convertir hasta el 15% de todo tu tráfico frío.
                        </p>
                      </div>

                      {/* Interactive Buttons */}
                      <div className="flex items-center gap-3 pt-2">
                        <span className="px-5 py-2.5 rounded-lg bg-cyan-400 text-black font-bold text-[11px] shadow-lg shadow-cyan-400/20 flex items-center gap-1">
                          Adquirir Servicio
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        </span>
                        <span className="px-4 py-2.5 rounded-lg border border-white/10 text-white/80 font-bold text-[11px] hover:bg-white/5">
                          Saber Más
                        </span>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="before-visual"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6 opacity-40 blur-[0.4px]"
                    >
                      {/* Clunky Header */}
                      <div className="flex justify-between items-center pb-4 border-b border-white/5">
                        <span className="font-sans font-bold text-xs text-white">Sitio_Antiguo_123</span>
                        <div className="flex gap-4 text-[10px] text-white/40">
                          <span>Home</span>
                          <span>About Us</span>
                          <span>Galeria</span>
                          <span>Blog</span>
                          <span>Precios</span>
                          <span>Contacto</span>
                        </div>
                      </div>

                      {/* Clunky Body */}
                      <div className="space-y-3">
                        <h4 className="text-xl font-bold font-sans text-white/70 max-w-lg leading-tight">
                          Bienvenido a Nuestra Empresa de Servicios Generales y Más.
                        </h4>
                        <div className="w-full h-24 bg-white/5 rounded border border-white/5 flex items-center justify-center">
                          <p className="text-[11px] text-white/30 italic">[Imagen de stock pesada tardando en cargar...]</p>
                        </div>
                      </div>

                      {/* Clunky Buttons */}
                      <div className="flex gap-2">
                        <span className="px-4 py-2 rounded bg-white/10 text-white/50 text-[10px]">
                          Enviar Mail
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Info Badges Overlay */}
                <div className="mt-8 pt-4 border-t border-white/5 flex flex-wrap gap-4 justify-between items-center text-xs text-white/40">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                    Tecnología: {activeTab === 'after' ? metrics.after.tech : metrics.before.tech}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 className={`w-3.5 h-3.5 ${activeTab === 'after' ? 'text-green-400' : 'text-red-400'}`} />
                    Leads: {activeTab === 'after' ? metrics.after.leads : metrics.before.leads}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
