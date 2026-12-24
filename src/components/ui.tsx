import { motion } from 'framer-motion'
import { Minus, Plus } from 'lucide-react'
import type { ReactNode } from 'react'
import type { Photo } from '../data/content'

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <Reveal className="max-w-2xl">
      <h2 className="text-4xl leading-[1.04] sm:text-5xl lg:text-6xl">{title}</h2>
      {children && <p className="mt-5 text-lg leading-relaxed text-mute">{children}</p>}
    </Reveal>
  )
}

export function Img({ photo, sizes, className = '', eager }: { photo: Photo; sizes: string; className?: string; eager?: boolean }) {
  return (
    <img
      src={photo.small ?? photo.src}
      srcSet={photo.small ? `${photo.small} 800w, ${photo.src} 1600w` : undefined}
      sizes={photo.small ? sizes : undefined}
      alt={photo.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      style={{ objectPosition: photo.position }}
      className={`object-cover ${className}`}
    />
  )
}

export function EastwayStamp() {
  return (
    <span className="badge bg-lava font-mono tracking-wider text-[#180900]">EASTWAY</span>
  )
}

export function Counter({
  label,
  hint,
  value,
  min,
  max,
  onChange,
}: {
  label: string
  hint?: string
  value: number
  min: number
  max: number
  onChange: (n: number) => void
}) {
  const btn =
    'grid size-11 place-items-center rounded-lg border border-white/15 text-ink transition hover:border-teal hover:text-teal active:scale-90 disabled:opacity-30 disabled:hover:border-white/15 disabled:hover:text-ink'
  return (
    <div role="group" aria-label={label} className="flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-obsidian/50 p-3 pl-4">
      <div>
        <div className="font-semibold">{label}</div>
        {hint && <div className="text-sm text-mute">{hint}</div>}
      </div>
      <div className="flex items-center gap-1">
        <button type="button" className={btn} aria-label={`Fewer: ${label}`} disabled={value <= min} onClick={() => onChange(value - 1)}>
          <Minus size={17} />
        </button>
        <output aria-live="polite" className="w-10 text-center font-mono text-xl font-semibold tabular-nums">
          {value}
        </output>
        <button type="button" className={btn} aria-label={`More: ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)}>
          <Plus size={17} />
        </button>
      </div>
    </div>
  )
}

export function Switch({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex min-h-13 w-full items-center justify-between gap-4 rounded-xl border border-white/10 bg-obsidian/50 px-4 text-left font-semibold"
    >
      {label}
      <span className={`relative h-7 w-12 flex-none rounded-full border transition-colors ${checked ? 'border-teal bg-teal/25' : 'border-white/20 bg-white/5'}`}>
        <span
          className={`absolute top-[3px] left-[3px] size-5 rounded-full transition duration-300 ease-out-soft ${checked ? 'translate-x-5 bg-teal' : 'bg-mute'}`}
        />
      </span>
    </button>
  )
}

export function WhatsAppIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm0 18.15a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.22 8.22 0 1 1 6.98 3.86Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23a7.4 7.4 0 0 1-1.38-1.72c-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.44.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.25-.86.84-.86 2.06s.89 2.39 1.01 2.56c.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  )
}
