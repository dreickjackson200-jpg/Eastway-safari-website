import { useId } from 'react'

const RAYS = [
  { x: 125, y: 75, w: 22, h: 7, t: 'rotate(-22 136 78.5)' },
  { x: 146, y: 45, w: 22, h: 7, t: 'rotate(-50 157 48.5)' },
  { x: 186.5, y: 29, w: 7, h: 22 },
  { x: 212, y: 45, w: 22, h: 7, t: 'rotate(50 223 48.5)' },
  { x: 233, y: 75, w: 22, h: 7, t: 'rotate(22 244 78.5)' },
]

export const SUN = '#df7a24'
const INK = '#f6f2ea'

/**
 * Animated EastWay sun and acacia, ported from brand/eastway-animated-logo.html.
 * Animation classes (ew-*) live in index.css and respect reduced motion.
 */
function Mark() {
  const clip = useId()
  return (
    <>
      <g fill={SUN}>
        {RAYS.map((r) => (
          <rect key={r.x} className="ew-ray" x={r.x} y={r.y} width={r.w} height={r.h} rx="3.5" transform={r.t} />
        ))}
      </g>
      <defs>
        <clipPath id={clip}>
          <rect x="120" y="28" width="140" height="69" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <circle className="ew-sun-disc" cx="190" cy="96" r="24" fill={SUN} />
      </g>
      <rect className="ew-horizon" x="146" y="95" width="88" height="4" rx="2" fill={INK} />
      <g className="ew-tree-stroke" stroke={INK} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path strokeWidth="4.5" d="M188 96 C187 83, 183 72, 172 63" />
        <path strokeWidth="3" d="M183 79 C188 73, 195 69, 205 66" />
        <path strokeWidth="4" d="M134 62 C141 53, 156 49, 174 49 C184 49, 194 48, 206 50 C224 52, 239 56, 246 62 C231 65, 210 66, 188 66 C168 66, 148 65, 134 62 Z" />
        <path strokeWidth="2.5" d="M154 50 C166 40, 184 37, 202 41 C211 43, 219 46, 225 51" />
      </g>
    </>
  )
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="120 24 140 80" className={`ew-logo overflow-visible ${className ?? ''}`} aria-hidden="true">
      <Mark />
    </svg>
  )
}

export function LogoFull({ className }: { className?: string }) {
  return (
    <svg viewBox="60 24 260 162" className={`ew-logo overflow-visible ${className ?? ''}`} role="img" aria-label="Safaris by EastWay Adventures" fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif">
      <Mark />
      <text x="190" y="121" textAnchor="middle" fontSize="12" fontWeight="700" letterSpacing="2.8">
        <tspan className="ew-word ew-word-1" fill={SUN}>SAFARIS</tspan>
        <tspan fill={SUN}> </tspan>
        <tspan className="ew-word ew-word-2" fill={INK}>BY</tspan>
      </text>
      <text x="190" y="156" textAnchor="middle" fontSize="38" fontWeight="800" letterSpacing="-0.6">
        <tspan className="ew-word ew-word-3" fill={INK}>East</tspan>
        <tspan className="ew-word ew-word-4" fill={SUN}>Way</tspan>
      </text>
      <line className="ew-dash" x1="68" y1="174.5" x2="98" y2="174.5" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <text x="190" y="179" textAnchor="middle" fontSize="13" fontWeight="700" letterSpacing="3.2">
        <tspan className="ew-word ew-word-5" fill={SUN}>ADVENTURES</tspan>
      </text>
      <line className="ew-dash" x1="282" y1="174.5" x2="312" y2="174.5" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}
