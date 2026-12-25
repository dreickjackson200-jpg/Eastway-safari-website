import type { CSSProperties } from 'react'
import { company } from '../data/content'

export function TrustBadges({ className = '' }: { className?: string }) {
  return (
    <div
      className={`flex flex-wrap items-center gap-2.5 ${className}`}
      aria-label="Credentials and listings"
    >
      <span
        className="badge glass rise border-emerald-400/25 text-ink/90 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--color-teal)]/50"
        style={{ '--i': 0 } as CSSProperties}
      >
        <span className="pulse-dot" aria-hidden="true" />
        Certified Tour Operator · TATO
      </span>

      <a
        href={company.getYourGuideUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="badge glass rise group transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--color-ew-sun)]/65 hover:text-white hover:shadow-[0_10px_28px_-10px_rgb(223_122_36/0.45)]"
        style={{ '--i': 1 } as CSSProperties}
      >
        <span className="font-mono text-[10px] tracking-wider text-[var(--color-ew-sun)] transition-transform duration-300 group-hover:scale-110">
          GYG
        </span>
        GetYourGuide Partner
      </a>

      <a
        href={company.tripadvisorUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="badge glass rise group transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--color-teal)]/65 hover:text-white hover:shadow-[0_10px_28px_-10px_rgb(0_245_160/0.35)]"
        style={{ '--i': 2 } as CSSProperties}
      >
        <span className="font-mono text-[10px] tracking-wider text-[var(--color-teal)] transition-transform duration-300 group-hover:scale-110">
          TA
        </span>
        Tripadvisor Reviews
      </a>
    </div>
  )
}
