import { motion, AnimatePresence } from 'motion/react'
import { ArrowRight, Zap, CheckCircle2, ShieldCheck, Heart, Star, Calendar, MessageSquare } from 'lucide-react'
import { SectorConfig } from '../lib/types'

interface HeroProps {
  activeSector: SectorConfig
  onNavigateToSectors: () => void
}

export default function Hero({ activeSector, onNavigateToSectors }: HeroProps) {
  const isDemoMode = activeSector.id !== 'nexor'

  // Custom mock renderers inside the browser mockup depending on the selected sector
  const renderMockupContent = () => {
    switch (activeSector.id) {
      case 'dentist':
        return (
          <div className="space-y-4 text-left">
            <div className="flex items-center gap-2 pb-2 border-b border-white/5">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
              <p className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Consultorio Abierto • Citas Hoy</p>
            </div>
            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2">
              <p className="text-xs font-bold text-white">Próximo Turno Disponible</p>
              <div className="flex justify-between items-center text-[11px] text-white/70">
                <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-[#00f5d4]" /> Hoy, 4:30 PM</span>
                <span className="px-2 py-0.5 rounded bg-[#00f5d4]/20 text-[#00f5d4] font-bold text-[9px]">Reservar</span>
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#00f5d4]/5 border border-[#00f5d4]/15 space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-xs text-[#00f5d4] font-bold">DR</div>
                <div>
                  <p className="text-xs font-bold text-white">Dr. Ruiz</p>
                  <p className="text-[9px] text-white/50">Implantes & Estética</p>
                </div>
              </div>
              <p className="text-[10px] text-white/70 leading-relaxed">"Garantizamos un procedimiento 100% libre de dolor gracias a nuestra tecnología alemana."</p>
            </div>
          </div>
        )
      case 'restaurant':
        return (
          <div className="space-y-4 text-left">
            <div className="relative rounded-xl overflow-hidden bg-white/5 border border-white/10 p-3 flex gap-3 items-center">
              <div className="w-16 h-16 rounded-lg bg-orange-500/10 border border-orange-500/20 flex flex-col items-center justify-center text-orange-400">
                <span className="text-lg font-bold">🍳</span>
                <span className="text-[9px] font-bold uppercase tracking-wider">Autor</span>
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold text-white">Pulpo Braseado del Chef</p>
                <p className="text-[10px] text-white/60">Maridado con vino blanco de altura.</p>
                <p className="text-xs font-black text-[#ff9f1c]">$48,000 COP</p>
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2">
              <p className="text-[10px] uppercase font-bold tracking-wider text-white/50">Reserva de Experiencia</p>
              <div className="grid grid-cols-2 gap-2 text-[10px]">
                <div className="bg-white/5 p-2 rounded text-center text-white/80 border border-white/5">2 Personas</div>
                <div className="bg-[#ff9f1c] p-2 rounded text-center text-black font-bold">8:00 PM</div>
              </div>
            </div>
          </div>
        )
      case 'gym':
        return (
          <div className="space-y-4 text-left">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-white/50 uppercase font-bold">Tu Desempeño</p>
                <p className="text-sm font-black text-white">7 Días de Racha 🔥</p>
              </div>
              <div className="w-12 h-12 rounded-full border-2 border-[#ccff00] flex items-center justify-center text-[10px] text-[#ccff00] font-black">
                92%
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2">
              <p className="text-xs font-bold text-white">Clase Sugerida</p>
              <div className="flex justify-between items-center text-[10px] text-white/70">
                <span>Power HIIT & Fuerza</span>
                <span className="text-[#ccff00] font-bold">6:00 PM (Hoy)</span>
              </div>
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-[#ccff00] rounded-full" style={{ width: '80%' }} />
              </div>
            </div>
          </div>
        )
      case 'lawyer':
        return (
          <div className="space-y-4 text-left">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-2">
              <p className="text-[10px] uppercase font-bold tracking-widest text-white/40">Estatus del Asunto</p>
              <div className="flex justify-between items-center text-xs">
                <span className="text-white font-bold">Auditoría del Contrato</span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold text-[9px]">Completado</span>
              </div>
              <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-400 rounded-full" style={{ width: '100%' }} />
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#dfb76c]/5 border border-[#dfb76c]/20 space-y-1">
              <p className="text-xs font-bold text-[#dfb76c]">Asesoría Telefónica Directa</p>
              <p className="text-[10px] text-white/70 leading-relaxed">Conéctate directamente con el Socio Principal de la firma legal.</p>
            </div>
          </div>
        )
      case 'realestate':
        return (
          <div className="space-y-4 text-left">
            <div className="relative rounded-xl overflow-hidden bg-white/5 border border-white/10">
              <div className="h-28 bg-gradient-to-tr from-emerald-950 to-emerald-900 flex items-center justify-center p-3 relative">
                <span className="text-4xl">🏡</span>
                <span className="absolute top-2 right-2 px-2 py-0.5 rounded bg-emerald-500 text-black text-[9px] font-black">EXCLUSIVO</span>
              </div>
              <div className="p-3 space-y-1">
                <p className="text-xs font-bold text-white">Villa Altavista Campestre</p>
                <p className="text-[10px] text-white/60">Rionegro, Antioquia • 320m²</p>
                <p className="text-xs font-black text-emerald-400">$1,450,000,000 COP</p>
              </div>
            </div>
          </div>
        )
      case 'barber':
        return (
          <div className="space-y-4 text-left">
            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2">
              <p className="text-xs font-bold text-white">Sillón Disponible Ahora</p>
              <div className="flex justify-between items-center text-[10px] text-white/70">
                <span>Barbero: Mateo (Senior)</span>
                <span className="px-2 py-0.5 rounded bg-[#e07a5f]/20 text-[#e07a5f] font-bold">Turno Libre</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
              <p className="text-[10px] uppercase font-bold tracking-widest text-white/40">Trago de Cortesía</p>
              <p className="text-xs text-white">Whisky Single Malt Incluido 🥃</p>
            </div>
          </div>
        )
      case 'hotel':
        return (
          <div className="space-y-4 text-left">
            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2">
              <p className="text-[10px] uppercase font-bold tracking-wider text-[#d4af37]">Suite Presidencial</p>
              <p className="text-xs text-white leading-relaxed font-bold">Servicio de mayordomo personal & Jacuzzi privado.</p>
              <div className="flex items-center gap-1 text-[10px] text-[#d4af37]">
                <Star className="w-3 h-3 fill-current" />
                <Star className="w-3 h-3 fill-current" />
                <Star className="w-3 h-3 fill-current" />
                <Star className="w-3 h-3 fill-current" />
                <Star className="w-3 h-3 fill-current" />
                <span className="text-white/60 ml-1">5.0 Estrellas Boutique</span>
              </div>
            </div>
          </div>
        )
      case 'car':
        return (
          <div className="space-y-4 text-left">
            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-[9px] uppercase font-black bg-[#ef233c]/20 text-[#ef233c] px-2 py-0.5 rounded">Súper Deportivo</span>
                <span className="text-[10px] text-white/40">Entrega Inmediata</span>
              </div>
              <p className="text-xs font-bold text-white">Porsche 911 GT3 RS (2025)</p>
              <p className="text-xs font-black text-[#ef233c]">$1,200,000,000 COP</p>
            </div>
          </div>
        )
      case 'ecommerce':
        return (
          <div className="space-y-4 text-left">
            <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded bg-[#6366f1]/20 flex items-center justify-center text-lg">⌨️</div>
                <div>
                  <p className="text-xs font-bold text-white">Teclado Mecánico Custom 75%</p>
                  <p className="text-[10px] text-white/50">Switches lubricados • Inalámbrico</p>
                </div>
              </div>
              <div className="flex justify-between items-center pt-1">
                <span className="text-xs font-bold text-[#6366f1]">$340,000 COP</span>
                <span className="px-3 py-1 rounded bg-[#6366f1] text-black text-[9px] font-bold">Agregar</span>
              </div>
            </div>
          </div>
        )
      case 'academy':
        return (
          <div className="space-y-4 text-left">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-2">
              <div className="flex justify-between items-center text-[10px] text-white/50">
                <span>Tu Progreso Académico</span>
                <span>45% Completado</span>
              </div>
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-[#8b5cf6] rounded-full" style={{ width: '45%' }} />
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#8b5cf6]/10 border border-[#8b5cf6]/20 space-y-1">
              <p className="text-xs font-bold text-white">Siguiente Módulo: React Hooks</p>
              <p className="text-[10px] text-white/60">Diseño avanzado de flujos reactivos con Framer Motion.</p>
            </div>
          </div>
        )
      default: // nexor / Agency
        return (
          <div className="space-y-4 text-left">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
              <p className="text-[10px] uppercase font-bold tracking-wider text-cyan-400">NexorDT Cloud Dashboard</p>
              <p className="text-xs text-white">Tasa de Conversión General: <span className="text-green-400 font-bold">14.8%</span></p>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1">
              <p className="text-[10px] uppercase font-bold tracking-wider text-purple-400">Monitoreo de Velocidad</p>
              <p className="text-xs text-white">Carga Promedio: <span className="text-cyan-400 font-bold">0.4s (FCP)</span></p>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-1.5">
              <p className="text-[10px] uppercase font-bold tracking-wider text-white/40">Último Lead Capturado</p>
              <div className="flex justify-between items-center text-[10px] text-white/70">
                <span>Juan Restrepo (Dentista)</span>
                <span className="text-[#00f5d4] font-bold">Hace 2m</span>
              </div>
            </div>
          </div>
        )
    }
  }

  return (
    <section 
      id="hero" 
      className={`min-h-screen flex items-center justify-center pt-32 pb-24 px-4 overflow-hidden bg-gradient-to-br ${activeSector.colors.gradient} relative transition-all duration-700`}
    >
      {/* Dynamic Animated Color Blobs based on current theme */}
      <div 
        className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full blur-[120px] pointer-events-none opacity-20 transition-all duration-700" 
        style={{ backgroundColor: activeSector.colors.accent }}
      />
      <div 
        className="absolute bottom-1/4 right-1/10 w-[450px] h-[450px] rounded-full blur-[140px] pointer-events-none opacity-15 transition-all duration-700" 
        style={{ backgroundColor: activeSector.colors.accent }}
      />

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left column: Persuasive Copywriting and CTA */}
        <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
          
          {/* Tagline Badge */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSector.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold uppercase tracking-wider"
              style={{ 
                backgroundColor: `${activeSector.colors.accent}12`, 
                borderColor: `${activeSector.colors.accent}35`, 
                color: activeSector.colors.accent 
              }}
            >
              <Zap className="w-3.5 h-3.5 animate-pulse" />
              <span>{isDemoMode ? `Ejemplo Real: ${activeSector.name}` : 'Estándar Premium de Conversión'}</span>
            </motion.div>
          </AnimatePresence>

          {/* Headline and Subtitle */}
          <div className="space-y-4">
            <AnimatePresence mode="wait">
              <motion.h1
                key={activeSector.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-black font-display tracking-tight text-white leading-tight"
              >
                {activeSector.title.split(activeSector.name).map((part, index) => (
                  <span key={index}>
                    {part}
                    {index === 0 && isDemoMode && (
                      <span style={{ color: activeSector.colors.accent }} className="block lg:inline"> {activeSector.name.split('/')[0]} </span>
                    )}
                  </span>
                ))}
                {!isDemoMode && (
                  <span>
                    Webs que <span className="bg-gradient-to-r bg-clip-text text-transparent" style={{ color: activeSector.colors.accent, backgroundImage: `linear-gradient(to right, ${activeSector.colors.accent}, #9333ea)` }}>Convierten</span> Visitas en Clientes
                  </span>
                )}
              </motion.h1>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.p
                key={activeSector.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4, delay: 0.05 }}
                className="text-white/80 text-sm sm:text-base lg:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans"
              >
                {activeSector.description}
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Bullet USPs */}
          <div className="flex flex-wrap gap-4 justify-center lg:justify-start text-xs font-semibold text-white/70">
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5">
              <CheckCircle2 className="w-3.5 h-3.5" style={{ color: activeSector.colors.accent }} /> Carga en 0.4 Segundos
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5">
              <ShieldCheck className="w-3.5 h-3.5" style={{ color: activeSector.colors.accent }} /> Base de Datos Integrada
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/5">
              <Star className="w-3.5 h-3.5" style={{ color: activeSector.colors.accent }} /> Copywriting Persuasivo
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
            <a
              href={`https://wa.me/573002831004?text=${encodeURIComponent(activeSector.whatsappMessage)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-xs sm:text-sm font-black tracking-wide shadow-xl transition-all hover:scale-[1.03] flex items-center justify-center gap-2"
              style={{ 
                backgroundColor: activeSector.colors.accent, 
                color: activeSector.colors.primary === '#050212' || activeSector.colors.primary === '#03001e' ? '#000000' : activeSector.colors.primary,
                shadowColor: `${activeSector.colors.accent}40`
              }}
            >
              <span>{activeSector.ctaText}</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            {!isDemoMode ? (
              <button
                onClick={onNavigateToSectors}
                className="w-full sm:w-auto px-7 py-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold text-xs sm:text-sm transition-all"
              >
                Probar Simulador de Sectores
              </button>
            ) : (
              <button
                onClick={() => onNavigateToSectors()}
                className="w-full sm:w-auto px-7 py-4 rounded-xl border border-white/10 hover:bg-white/5 text-white/80 font-bold text-xs sm:text-sm transition-all"
              >
                Ver Otros Sectores
              </button>
            )}
          </div>
        </div>

        {/* Right column: Beautiful Dynamic 3D Browser Mockup */}
        <div className="lg:col-span-5 relative">
          <motion.div
            initial={{ opacity: 0, x: 30, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative mx-auto max-w-[420px] lg:max-w-none rounded-2xl border border-white/10 bg-black/40 p-1 shadow-2xl backdrop-blur-xl"
            style={{ borderColor: `${activeSector.colors.accent}20` }}
          >
            {/* Glossy Browser Chrome Frame */}
            <div className="rounded-[14px] bg-neutral-900/60 overflow-hidden border border-white/5">
              <div className="bg-white/[0.03] px-4 py-3 flex items-center justify-between border-b border-white/5">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-500/30" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/30" />
                  <span className="w-3 h-3 rounded-full bg-green-500/30" />
                </div>
                <div className="bg-white/5 px-4 py-1 rounded text-[10px] text-white/50 border border-white/5 font-mono select-none tracking-wide">
                  {isDemoMode ? `nexordt.co/demo-${activeSector.id}` : 'nexordt.co/landing'}
                </div>
                <div className="w-6" />
              </div>

              {/* Dynamic Mockup Body */}
              <div className="p-6 min-h-[300px] flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSector.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-6"
                  >
                    {/* Header line inside the simulator mockup */}
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-black text-white flex items-center gap-1">
                        <span>{activeSector.emoji}</span>
                        <span>{isDemoMode ? activeSector.name.split(' / ')[0] : 'NexorDT'}</span>
                      </span>
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: activeSector.colors.accent }} />
                    </div>

                    {/* Sector specific visual showcase */}
                    {renderMockupContent()}

                    {/* Bottom CTA representation */}
                    <div className="pt-4 border-t border-white/5 flex justify-between items-center text-[10px] text-white/40">
                      <span>✓ SSL Seguro</span>
                      <span>✓ Carga en 0.4s</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Float badges for decoration */}
            <div className="absolute -top-4 -right-4 bg-white/5 border border-white/10 p-3 rounded-xl backdrop-blur-md shadow-2xl flex items-center gap-2">
              <div className="p-1 rounded bg-green-500/20 text-green-400">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="text-[10px]">
                <p className="font-bold text-white leading-none">Puntaje PageSpeed</p>
                <p className="text-white/50 text-[9px] mt-0.5">100/100 Impecable</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
