type P = { className?: string }

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

export function Icon({ name, className }: P & { name: string }) {
  const s = { ...base, className, viewBox: '0 0 24 24', width: 24, height: 24, 'aria-hidden': true }
  switch (name) {
    case 'pool':
      return (
        <svg {...s}>
          <path d="M2 18c2 0 2-1.2 4-1.2S8 18 10 18s2-1.2 4-1.2 2 1.2 4 1.2 2-1.2 4-1.2" />
          <path d="M2 21.5c2 0 2-1.2 4-1.2s2 1.2 4 1.2 2-1.2 4-1.2 2 1.2 4 1.2 2-1.2 4-1.2" />
          <path d="M8 15V5a2 2 0 0 1 4 0M16 15V5a2 2 0 0 1 4 0M8 9h8M8 12.5h8" />
        </svg>
      )
    case 'parking':
      return (
        <svg {...s}>
          <rect x="3" y="3" width="18" height="18" rx="4" />
          <path d="M9.5 17V7h3.5a3 3 0 0 1 0 6H9.5" />
        </svg>
      )
    case 'wifi':
      return (
        <svg {...s}>
          <path d="M2 8.8a15 15 0 0 1 20 0M5 12.4a10 10 0 0 1 14 0M8.5 15.9a5 5 0 0 1 7 0" />
          <circle cx="12" cy="19.5" r="1" fill="currentColor" />
        </svg>
      )
    case 'dining':
      return (
        <svg {...s}>
          <path d="M7 2v8a2 2 0 0 0 2 2v10M11 2v8a2 2 0 0 1-2 2M9 2v6" />
          <path d="M17 22V2c-2 1.5-3 4-3 7v4h3" />
        </svg>
      )
    case 'bell':
      return (
        <svg {...s}>
          <path d="M3 18h18M5 18a7 7 0 0 1 14 0M12 8V6M10 6h4" />
          <path d="M2 21h20" />
        </svg>
      )
    case 'leaf':
      return (
        <svg {...s}>
          <path d="M5 21c0-9 5-15 15-16-1 10-7 15-15 16Z" />
          <path d="M5 21 14 11" />
        </svg>
      )
    case 'users':
      return (
        <svg {...s}>
          <circle cx="9" cy="8" r="3.2" />
          <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
          <path d="M16 4.5a3 3 0 0 1 0 6M18 14c2 .7 3 2.7 3 6" />
        </svg>
      )
    case 'size':
      return (
        <svg {...s}>
          <path d="M4 9V4h5M20 15v5h-5M4 4l6 6M20 20l-6-6" />
        </svg>
      )
    case 'bed':
      return (
        <svg {...s}>
          <path d="M3 19V6M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-8v6" />
          <circle cx="6.5" cy="11.5" r="1.8" />
        </svg>
      )
    case 'pin':
      return (
        <svg {...s}>
          <path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z" />
          <circle cx="12" cy="9" r="2.5" />
        </svg>
      )
    case 'phone':
      return (
        <svg {...s}>
          <path d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 7 7L16 14l5 2v3a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2Z" />
        </svg>
      )
    case 'clock':
      return (
        <svg {...s}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      )
    case 'arrow':
      return (
        <svg {...s}>
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      )
    case 'left':
      return (
        <svg {...s}>
          <path d="M15 6l-6 6 6 6" />
        </svg>
      )
    case 'right':
      return (
        <svg {...s}>
          <path d="M9 6l6 6-6 6" />
        </svg>
      )
    case 'close':
      return (
        <svg {...s}>
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      )
    case 'menu':
      return (
        <svg {...s}>
          <path d="M4 7h16M4 12h16M4 17h10" />
        </svg>
      )
    case 'car':
      return (
        <svg {...s}>
          <path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM5 11h14" />
          <circle cx="7.5" cy="13.5" r=".8" fill="currentColor" />
          <circle cx="16.5" cy="13.5" r=".8" fill="currentColor" />
        </svg>
      )
    case 'plane':
      return (
        <svg {...s}>
          <path d="M10.5 13.5 3 11l1.5-1.5 8 .5 4-4.5a2 2 0 0 1 3 3L15 12.5l.5 8L14 22l-2.5-7.5L8 18v2.5L6.5 22 5 18l-3.5-1.5L3 15h2.5Z" />
        </svg>
      )
    case 'bus':
      return (
        <svg {...s}>
          <rect x="4" y="3" width="16" height="15" rx="3" />
          <path d="M4 11h16M8 18v3M16 18v3" />
          <circle cx="8" cy="14.5" r=".8" fill="currentColor" />
          <circle cx="16" cy="14.5" r=".8" fill="currentColor" />
        </svg>
      )
    case 'star':
      return (
        <svg viewBox="0 0 24 24" width="24" height="24" className={className} aria-hidden="true">
          <path
            fill="currentColor"
            d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9Z"
          />
        </svg>
      )
    default:
      return null
  }
}

/** Eight-pointed rosette, inspired by the carved wooden ceilings of Gjirokastër houses. */
export function Rosette({ className }: P) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.2">
        <rect x="22" y="22" width="56" height="56" />
        <rect x="22" y="22" width="56" height="56" transform="rotate(45 50 50)" />
        <circle cx="50" cy="50" r="18" />
        <circle cx="50" cy="50" r="9" />
        {Array.from({ length: 8 }).map((_, i) => (
          <line
            key={i}
            x1="50"
            y1="32"
            x2="50"
            y2="10"
            transform={`rotate(${i * 45} 50 50)`}
          />
        ))}
        <circle cx="50" cy="50" r="40" strokeDasharray="2 4" />
      </g>
    </svg>
  )
}

/** Kilim-style zig-zag band, a nod to the woven rugs found in every Gjirokastër "oda". */
export function KilimBand({ className }: P) {
  return <div className={`kilim ${className ?? ''}`} aria-hidden="true" />
}
