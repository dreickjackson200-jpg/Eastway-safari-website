import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react'
import { EastwayStamp, Img, SectionHead } from '../components/ui'
import { gallery, galleryTabs, type GalleryItem, type GalleryTab } from '../data/content'

function Lightbox({ items, index, setIndex }: { items: GalleryItem[]; index: number; setIndex: (n: number | null) => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const item = items[index]
  const go = (step: number) => setIndex((index + step + items.length) % items.length)

  useEffect(() => {
    const el = dialog.current
    el?.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
      el?.close()
    }
  }, [])

  const btn = 'glass-deep grid size-12 place-items-center rounded-full transition hover:border-teal hover:text-teal active:scale-90'
  return (
    <dialog
      ref={dialog}
      aria-label="Media viewer"
      onCancel={(e) => {
        e.preventDefault()
        setIndex(null)
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') go(1)
        if (e.key === 'ArrowLeft') go(-1)
      }}
      onClick={(e) => (e.target as HTMLElement).dataset.close !== undefined && setIndex(null)}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent text-ink"
    >
      <div data-close className="flex size-full flex-col items-center justify-center gap-5 p-4 sm:p-8">
        {item.video ? (
          <video key={item.id} src={`${item.video}.mp4`} poster={item.photo.src} controls autoPlay muted loop playsInline className="max-h-[74dvh] max-w-full rounded-xl" />
        ) : (
          <img key={item.id} src={item.full ?? item.photo.src} alt={item.photo.alt} className="max-h-[74dvh] max-w-full rounded-xl object-contain" />
        )}
        <div className="flex w-full max-w-2xl items-center justify-between gap-4">
          <button type="button" aria-label="Previous" className={btn} onClick={() => go(-1)}>
            <ChevronLeft size={22} />
          </button>
          <div className="text-center" aria-live="polite">
            <p className="font-semibold">{item.caption}</p>
            <p className="mt-1 font-mono text-xs text-mute">
              {index + 1} / {items.length}
            </p>
          </div>
          <button type="button" aria-label="Next" className={btn} onClick={() => go(1)}>
            <ChevronRight size={22} />
          </button>
        </div>
      </div>
      <button type="button" aria-label="Close viewer" className={`${btn} fixed top-4 right-4`} onClick={() => setIndex(null)}>
        <X size={22} />
      </button>
    </dialog>
  )
}

export default function Gallery() {
  const [tab, setTab] = useState<GalleryTab>('All')
  const [index, setIndex] = useState<number | null>(null)
  const items = gallery.filter((g) => tab === 'All' || g.tabs.includes(tab))

  return (
    <section id="gallery" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
        <SectionHead title="From the road and the summit" />
        <div role="group" aria-label="Filter gallery" className="no-bar -mx-5 flex gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:px-0">
          {galleryTabs.map((t) => (
            <button key={t} type="button" className="pill" aria-pressed={tab === t} onClick={() => setTab(t)}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
        <AnimatePresence initial={false}>
          {items.map((g, n) => (
            <motion.li key={g.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} className="mb-4 break-inside-avoid">
              <button type="button" onClick={() => setIndex(n)} aria-label={`Open: ${g.caption}`} style={{ aspectRatio: g.ratio }} className="lift group relative block w-full overflow-hidden rounded-2xl border border-white/10">
                <Img photo={g.photo} sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw" className="absolute inset-0 size-full transition-transform duration-700 ease-out-soft group-hover:scale-105" />
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-transparent to-transparent" />
                {g.eastway && (
                  <span className="absolute top-3 right-3">
                    <EastwayStamp />
                  </span>
                )}
                {g.video && (
                  <span className="glass-deep absolute top-1/2 left-1/2 grid size-14 -translate-1/2 place-items-center rounded-full text-teal transition-transform duration-300 group-hover:scale-110">
                    <Play size={20} fill="currentColor" className="ml-0.5" />
                  </span>
                )}
                <span className="absolute inset-x-4 bottom-3.5 text-left text-[0.95rem] font-semibold">{g.caption}</span>
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {index !== null && <Lightbox items={items} index={index} setIndex={setIndex} />}
    </section>
  )
}
