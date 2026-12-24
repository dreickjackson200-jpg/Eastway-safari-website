import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { packageLabel, plural, usd, useQuote } from '../lib/quote'

/** Appears after the hero and steps aside while the quote console or footer is on screen. */
export default function StickyBar() {
  const ctx = useQuote()
  const { pkg, quote, guests, total } = ctx
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScreen = new Set<Element>()
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? onScreen.add(e.target) : onScreen.delete(e.target)))
        setShow(onScreen.size === 0)
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    for (const id of ['top', 'quote', 'footer']) {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    }
    return () => io.disconnect()
  }, [])

  return (
    <AnimatePresence>
      {show && (
        <motion.aside
          aria-label="Your current estimate"
          initial={{ y: 110, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 110, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-3 bottom-3 z-30 mx-auto max-w-3xl pb-[env(safe-area-inset-bottom)]"
        >
          <div className="flex items-center gap-4 rounded-2xl border border-teal/30 bg-obsidian/92 py-2 pr-2 pl-4 shadow-[0_20px_60px_-20px_rgb(0_245_160/0.4)] backdrop-blur-xl sm:pl-5">
            <span className="pulse-dot hidden sm:block" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold sm:text-base">{packageLabel(ctx)}</div>
              <div className="font-mono text-xs whitespace-nowrap text-mute">
                {plural(quote.days, 'day')} · {plural(guests, 'guest')}
              </div>
            </div>
            <div className="text-right font-mono text-lg font-semibold tabular-nums text-amber sm:text-xl">
              {pkg ? (
                <>
                  <span className="sr-only">Estimated total </span>
                  {usd(total)}
                </>
              ) : (
                <span className="text-sm text-mute">No estimate yet</span>
              )}
            </div>
            <a href="#quote" className="btn btn-primary min-h-11! rounded-xl! px-4! text-sm! sm:px-5!">
              Book This
              <ArrowRight size={16} className="btn-arrow hidden sm:block" />
            </a>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
