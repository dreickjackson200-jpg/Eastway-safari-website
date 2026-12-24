const RAYS = [
  { x: 125, y: 75, w: 22, h: 7, t: 'rotate(-22 136 78.5)' },
  { x: 146, y: 45, w: 22, h: 7, t: 'rotate(-50 157 48.5)' },
  { x: 186.5, y: 29, w: 7, h: 22 },
  { x: 212, y: 45, w: 22, h: 7, t: 'rotate(50 223 48.5)' },
  { x: 233, y: 75, w: 22, h: 7, t: 'rotate(22 244 78.5)' },
]

/** EastWay sun and acacia, drawn from the supplied logo (brand/eastway-animated-logo.html). */
function Mark({ sun, ink }: { sun: string; ink: string }) {
  return (
    <>
      <g fill={sun}>
        {RAYS.map((r) => (
          <rect key={r.x} x={r.x} y={r.y} width={r.w} height={r.h} rx="3.5" transform={r.t} />
        ))}
        <path d="M166 97a24 24 0 0 1 48 0z" />
      </g>
      <rect x="146" y="95" width="88" height="4" rx="2" fill={ink} />
      <g stroke={ink} strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path strokeWidth="4.5" d="M188 96 C187 83, 183 72, 172 63" />
        <path strokeWidth="3" d="M183 79 C188 73, 195 69, 205 66" />
        <path strokeWidth="4" d="M134 62 C141 53, 156 49, 174 49 C184 49, 194 48, 206 50 C224 52, 239 56, 246 62 C231 65, 210 66, 188 66 C168 66, 148 65, 134 62 Z" />
        <path strokeWidth="2.5" d="M154 50 C166 40, 184 37, 202 41 C211 43, 219 46, 225 51" />
      </g>
    </>
  )
}

const SUN = '#df7a24'
const INK = '#f6f2ea'

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="120 24 140 80" className={className} aria-hidden="true">
      <Mark sun={SUN} ink={INK} />
    </svg>
  )
}

export function LogoFull({ className }: { className?: string }) {
  return (
    <svg viewBox="60 24 260 162" className={className} role="img" aria-label="Safaris by EastWay Adventures" fontFamily="system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif">
      <Mark sun={SUN} ink={INK} />
      <text x="190" y="121" textAnchor="middle" fontSize="12" fontWeight="700" letterSpacing="2.8" fill={INK}>
        <tspan fill={SUN}>SAFARIS</tspan> BY
      </text>
      <text x="190" y="156" textAnchor="middle" fontSize="38" fontWeight="800" letterSpacing="-0.6" fill={INK}>
        East<tspan fill={SUN}>Way</tspan>
      </text>
      <path d="M68 174.5h30M282 174.5h30" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <text x="190" y="179" textAnchor="middle" fontSize="13" fontWeight="700" letterSpacing="3.2" fill={SUN}>
        ADVENTURES
      </text>
    </svg>
  )
}
