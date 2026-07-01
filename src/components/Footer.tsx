import { Mail, Phone, MapPin, Globe, Sparkles, Send } from 'lucide-react'
import { SectorConfig } from '../lib/types'
import NexorLogo from './NexorLogo'

interface FooterProps {
  activeSector: SectorConfig
  onSelectSector: (id: string) => void
}

export default function Footer({ activeSector, onSelectSector }: FooterProps) {
  const isDemoMode = activeSector.id !== 'nexor'

  return (
    <footer 
      className="border-t py-16 px-4 transition-all duration-700"
      style={{ 
        backgroundColor: activeSector.colors.primary,
        borderColor: `${activeSector.colors.accent}12`
      }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <button
              onClick={() => {
                onSelectSector('nexor')
                window.scrollTo({ top: 0, behavior: 'smooth' })
              }}
              className="focus:outline-none transition-transform hover:scale-[1.02]"
            >
              <NexorLogo size={36} activeSector={activeSector} showText={true} />
            </button>
            <p className="text-xs leading-relaxed text-white/50">
              Desarrollamos ingeniería web de alto impacto y conversión para marcas que lideran su industria.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4">
              Navegación
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#before-after" className="text-white/60 hover:text-white transition-colors">Antes vs Después</a>
              </li>
              <li>
                <a href="#benefits" className="text-white/60 hover:text-white transition-colors">Beneficios</a>
              </li>
              <li>
                <a href="#explore-sectors" className="text-white/60 hover:text-white transition-colors">Simulador</a>
              </li>
              <li>
                <a href="#process" className="text-white/60 hover:text-white transition-colors">Nuestro Proceso</a>
              </li>
            </ul>
          </div>

          {/* Dynamic Services / Specialties */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4">
              {isDemoMode ? `Servicios del Sector` : 'Soluciones Nexor'}
            </h4>
            <ul className="space-y-2.5 text-xs text-white/60">
              {activeSector.services.map((srv) => (
                <li key={srv.title} className="truncate">
                  {srv.title}
                </li>
              ))}
              {!isDemoMode && (
                <li>
                  <a href="#pricing" className="text-white/60 hover:text-white transition-colors">Planes y Precios</a>
                </li>
              )}
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-4">
              Contacto Directo
            </h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-center gap-2 text-white/60">
                <Mail className="w-3.5 h-3.5" style={{ color: activeSector.colors.accent }} />
                <a href="mailto:hola@nexordt.com" className="hover:text-white transition-colors">hola@nexordt.com</a>
              </li>
              <li className="flex items-center gap-2 text-white/60">
                <Phone className="w-3.5 h-3.5" style={{ color: activeSector.colors.accent }} />
                <a href="tel:+573002831004" className="hover:text-white transition-colors">+57 300 283 1004</a>
              </li>
              <li className="flex items-center gap-2 text-white/60">
                <MapPin className="w-3.5 h-3.5" style={{ color: activeSector.colors.accent }} />
                <span>Medellín, Colombia</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-white/40">
          <p>© {new Date().getFullYear()} NexorDT. Todos los derechos reservados. Medellín, CO.</p>
          <div className="flex gap-6 font-semibold">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3 h-3" style={{ color: activeSector.colors.accent }} />
              Ingeniería Premium
            </span>
            <span className="flex items-center gap-1">
              <Globe className="w-3 h-3" style={{ color: activeSector.colors.accent }} />
              SaaS de 2026
            </span>
          </div>
        </div>

      </div>
    </footer>
  )
}
