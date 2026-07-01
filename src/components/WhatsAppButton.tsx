import { MessageSquare } from 'lucide-react'
import { useState } from 'react'
import { SectorConfig } from '../lib/types'

interface WhatsAppButtonProps {
  activeSector: SectorConfig
}

export default function WhatsAppButton({ activeSector }: WhatsAppButtonProps) {
  const [isHovered, setIsHovered] = useState(false)
  const phoneNumber = '573002831004'

  const handleClick = () => {
    const encodedMessage = encodeURIComponent(activeSector.whatsappMessage)
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`
    window.open(whatsappURL, '_blank')
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={handleClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="flex items-center gap-2.5 text-white font-bold py-3.5 px-4.5 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 active:scale-95 group relative overflow-hidden"
        style={{ backgroundColor: activeSector.colors.accent === '#03001e' ? '#00d4ff' : activeSector.colors.accent, color: '#03001e' }}
      >
        <MessageSquare className="w-5 h-5 fill-current" />
        
        <span className="text-xs font-black tracking-wide max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap">
          WhatsApp de {activeSector.name.split(' / ')[0]}
        </span>

        {/* Glow effect */}
        <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity rounded-full" />
      </button>
    </div>
  )
}
