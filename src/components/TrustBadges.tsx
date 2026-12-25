import type { CSSProperties } from 'react'
import { company } from '../data/content'

interface TrustBadgesProps {
  className?: string
  compact?: boolean
}

export function TrustBadges({ className = '', compact = false }: TrustBadgesProps) {
  const pillSize = compact ? 'text-[11px] py-1 px-2.5 gap-1.5' : 'gap-2'

  return (
    <div
      className={`flex flex-wrap items-center gap-2 ${className}`}
      aria-label="Credentials and listings"
    >
      <span
        className={`badge glass rise group ${pillSize} relative overflow-hidden border-emerald-400/25 text-ink/90 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--color-teal)]/50`}
        style={{ '--i': 0 } as CSSProperties}
      >
        <span className="pulse-dot" aria-hidden="true" />
        <span className="ew-word-shine relative inline-block transition-transform duration-300 group-hover:translate-x-0.5">
          {compact ? 'TATO' : 'Certified Tour Operator · TATO'}
        </span>
      </span>

      <a
        href={company.getYourGuideUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`badge glass rise group relative overflow-hidden ${pillSize} transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--color-ew-sun)]/65 hover:text-white hover:shadow-[0_10px_28px_-10px_rgb(223_122_36/0.45)]`}
        style={{ '--i': 1 } as CSSProperties}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
        />
        <span className="ew-word-bob relative font-mono text-[10px] tracking-wider text-[var(--color-ew-sun)] transition-transform duration-300 group-hover:scale-110">
          GYG
        </span>
        <span className="relative inline-block transition-transform duration-300 group-hover:translate-x-0.5">
          {compact ? 'GetYourGuide' : 'GetYourGuide Partner'}
        </span>
      </a>

      <a
        href={company.tripadvisorUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`badge glass rise group relative overflow-hidden ${pillSize} transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--color-teal)]/65 hover:text-white hover:shadow-[0_10px_28px_-10px_rgb(0_245_160/0.35)]`}
        style={{ '--i': 2 } as CSSProperties}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
        />
        <span
          className="ew-word-bob relative font-mono text-[10px] tracking-wider text-[var(--color-teal)] transition-transform duration-300 group-hover:scale-110"
          style={{ animationDelay: '0.4s' } as CSSProperties}
        >
          TA
        </span>
        <span className="relative inline-block transition-transform duration-300 group-hover:translate-x-0.5">
          {compact ? 'Tripadvisor' : 'Tripadvisor Reviews'}
        </span>
      </a>
    </div>
  )
}
