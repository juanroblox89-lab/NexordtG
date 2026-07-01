import { SectorConfig } from '../lib/types'

interface NexorLogoProps {
  size?: number
  activeSector?: SectorConfig
  showText?: boolean
  className?: string
}

export default function NexorLogo({ 
  size = 40, 
  activeSector, 
  showText = false, 
  className = "" 
}: NexorLogoProps) {
  // Use official accent color #00d4ff or active sector's accent color
  const accentColor = activeSector?.colors?.accent || '#00d4ff'
  const isDemo = activeSector && activeSector.id !== 'nexor'

  // Unique ID for SVG filter to prevent clashes if multiple logos are rendered
  const filterId = `nexor-glow-${isDemo ? activeSector.id : 'official'}`

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* High-Fidelity SVG NexorDT Icon */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="select-none filter drop-shadow-sm"
      >
        <defs>
          {/* Advanced multi-level neon glow effect matching the official logo */}
          <filter id={filterId} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="blur1" />
            <feGaussianBlur stdDeviation="1.5" result="blur2" />
            <feMerge>
              <feMergeNode in="blur1" />
              <feMergeNode in="blur2" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer Circular Ring with Glow */}
        <circle
          cx="50"
          cy="50"
          r="44"
          stroke={accentColor}
          strokeWidth="3.5"
          filter={`url(#${filterId})`}
          className="transition-all duration-700"
          style={{ opacity: 0.9 }}
        />

        {/* Inner Rounded Square with Glow */}
        <rect
          x="28"
          y="28"
          width="44"
          height="44"
          rx="12"
          stroke={accentColor}
          strokeWidth="3.5"
          filter={`url(#${filterId})`}
          className="transition-all duration-700"
          style={{ opacity: 0.95 }}
        />

        {/* Electrocardiogram Heartbeat Waveform inside the rounded square */}
        <path
          d="M 35 50 L 44 50 L 51 35 L 56 65 L 61 50 L 65 50"
          stroke={accentColor}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter={`url(#${filterId})`}
          className="transition-all duration-700"
        />
      </svg>

      {/* Optional branded typography adjacent to logo icon */}
      {showText && (
        <div className="flex flex-col items-start leading-none">
          <span className="font-display font-black tracking-wide text-white text-lg md:text-xl">
            Nexor<span style={{ color: accentColor }} className="transition-colors duration-700">DT</span>
          </span>
          {isDemo && activeSector && (
            <span className="text-[9px] uppercase font-bold tracking-widest text-white/50 mt-0.5">
              Demo: {activeSector.name.split(' / ')[0]}
            </span>
          )}
        </div>
      )}
    </div>
  )
}
