import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { LogoFull } from './Logo'

const links = [
  ['Packages', '#packages'],
  ['Destinations', '#destinations'],
  ['Gallery', '#gallery'],
  ['Guides', '#guides'],
]

export default function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        solid || open
          ? 'border-b border-white/10 bg-obsidian/80 backdrop-blur-xl'
          : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-18 sm:gap-6 sm:px-8">
        <a
          href="#top"
          className="ew-logo-wrap flex shrink-0 items-center gap-3"
          aria-label="Safaris by Eastway Adventures, back to top"
        >
          <LogoFull className="h-8 w-auto sm:h-10" />
        </a>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="py-3 text-[0.95rem] font-medium text-ink/85 transition-colors hover:text-teal"
            >
              {label}
            </a>
          ))}
          <a href="#quote" className="btn btn-ghost min-h-11! px-5!">
            Build a Quote
          </a>
        </nav>
        <button
          type="button"
          className="grid size-11 shrink-0 place-items-center rounded-lg border border-white/15 bg-obsidian/40 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-white/10 px-4 pt-1 pb-5 sm:px-5"
        >
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center border-b border-white/10 py-2.5 text-base font-medium text-ink/90 transition-colors hover:text-teal"
            >
              {label}
            </a>
          ))}
          <a
            href="#quote"
            onClick={() => setOpen(false)}
            className="mt-3 flex min-h-11 w-full items-center justify-center rounded-lg border border-white/20 bg-obsidian/60 px-4 py-2.5 text-sm font-semibold text-teal transition-colors hover:border-teal"
          >
            Build a Quote
          </a>
        </nav>
      )}
    </header>
  )
}
