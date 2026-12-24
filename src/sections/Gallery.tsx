import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDownToLine,
  ArrowUpFromLine,
  ChevronLeft,
  ChevronRight,
  Film,
  Layers,
  LayoutGrid,
  Play,
  RotateCcw,
  X,
} from 'lucide-react'
import { EastwayStamp, Img, SectionHead } from '../components/ui'
import { gallery, galleryTabs, type GalleryItem, type GalleryTab } from '../data/content'

type ViewMode = 'bento' | 'filmstrip' | 'desk'

function Lightbox({
  items,
  index,
  setIndex,
}: {
  items: GalleryItem[]
  index: number
  setIndex: (n: number | null) => void
}) {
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

  const btn =
    'glass-deep grid size-12 place-items-center rounded-full transition hover:border-teal hover:text-teal active:scale-90'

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
          <video
            key={item.id}
            src={`${item.video}.mp4`}
            poster={item.photo.src}
            controls
            autoPlay
            muted
            loop
            playsInline
            className="max-h-[74dvh] max-w-full rounded-xl"
          />
        ) : (
          <img
            key={item.id}
            src={item.full ?? item.photo.src}
            alt={item.photo.alt}
            className="max-h-[74dvh] max-w-full rounded-xl object-contain"
          />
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
      <button
        type="button"
        aria-label="Close viewer"
        className={`${btn} fixed top-4 right-4`}
        onClick={() => setIndex(null)}
      >
        <X size={22} />
      </button>
    </dialog>
  )
}

function bentoSpan(index: number, isAll: boolean) {
  if (!isAll) return 'sm:col-span-1 lg:col-span-4 lg:row-span-1'
  if (index === 0) return 'sm:col-span-2 lg:col-span-6 lg:row-span-2'
  if (index === 1 || index === 2) return 'sm:col-span-1 lg:col-span-3 lg:row-span-2'
  if (index === 3 || index === 4) return 'sm:col-span-1 lg:col-span-6 lg:row-span-1'
  return 'sm:col-span-1 lg:col-span-4 lg:row-span-1'
}

function tiltFor(id: string | number) {
  const s = String(id)
  let hash = 0
  for (let i = 0; i < s.length; i++) hash = (hash * 31 + s.charCodeAt(i)) % 360
  return ((hash % 13) - 6) * 0.65
}

export default function Gallery() {
  const [tab, setTab] = useState<GalleryTab>('All')
  const [mode, setMode] = useState<ViewMode>('bento')
  const [index, setIndex] = useState<number | null>(null)
  const [stackOrder, setStackOrder] = useState<string[]>([])
  const [resetKey, setResetKey] = useState(0)
  const deckRef = useRef<HTMLDivElement>(null)

  const items = gallery.filter((g) => tab === 'All' || g.tabs.includes(tab))

  const itemIds = items.map((g) => String(g.id))
  const existingIds = stackOrder.filter((id) => itemIds.includes(id))
  const missingIds = itemIds.filter((id) => !existingIds.includes(id))
  const orderedIds = [...existingIds, ...missingIds]

  const bringToFront = (id: string) => {
    setStackOrder((prev) => {
      const base = prev.length ? prev : itemIds
      return [...base.filter((x) => x !== id), id]
    })
  }

  const sendToBack = (id: string) => {
    setStackOrder((prev) => {
      const base = prev.length ? prev : itemIds
      return [id, ...base.filter((x) => x !== id)]
    })
  }

  const zIndexFor = (id: string) => {
    const pos = orderedIds.indexOf(id)
    return pos === -1 ? 1 : pos + 1
  }

  const handleTabChange = (nextTab: GalleryTab) => {
    setTab(nextTab)
    setIndex(null)
  }

  return (
    <section id="gallery" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHead title="From the road and the summit" />
        <div className="flex flex-wrap items-center gap-3">
          <div
            role="group"
            aria-label="Filter gallery"
            className="no-bar -mx-5 flex gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:px-0"
          >
            {galleryTabs.map((t) => (
              <button
                key={t}
                type="button"
                className="pill"
                aria-pressed={tab === t}
                onClick={() => handleTabChange(t)}
              >
                {t}
              </button>
            ))}
          </div>

          <div role="group" aria-label="Gallery layout mode" className="flex gap-1.5">
            <button
              type="button"
              className="pill inline-flex items-center gap-1.5"
              aria-pressed={mode === 'bento'}
              onClick={() => setMode('bento')}
            >
              <LayoutGrid size={15} aria-hidden="true" />
              Bento
            </button>
            <button
              type="button"
              className="pill inline-flex items-center gap-1.5"
              aria-pressed={mode === 'filmstrip'}
              onClick={() => setMode('filmstrip')}
            >
              <Film size={15} aria-hidden="true" />
              Filmstrip
            </button>
            <button
              type="button"
              className="pill inline-flex items-center gap-1.5"
              aria-pressed={mode === 'desk'}
              onClick={() => setMode('desk')}
            >
              <Layers size={15} aria-hidden="true" />
              Desk
            </button>
          </div>
        </div>
      </div>

      {mode === 'bento' && (
        <ul className="mt-10 grid auto-rows-[230px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
          <AnimatePresence mode="popLayout" initial={false}>
            {items.map((g, n) => (
              <motion.li
                key={g.id}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.42, delay: Math.min(n, 6) * 0.045 }}
                className={bentoSpan(n, tab === 'All')}
              >
                <button
                  type="button"
                  onClick={() => setIndex(n)}
                  aria-label={`Open: ${g.caption}`}
                  className="lift group relative size-full overflow-hidden rounded-2xl border border-white/10 text-left"
                >
                  <Img
                    photo={g.photo}
                    sizes="(min-width: 1024px) 600px, (min-width: 640px) 50vw, 100vw"
                    className="absolute inset-0 size-full transition-transform duration-700 ease-out-soft group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/15 to-transparent"
                  />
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
                  <span className="absolute inset-x-4 bottom-3.5 line-clamp-1 text-left text-[0.95rem] font-semibold">
                    {g.caption}
                  </span>
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}

      {mode === 'filmstrip' && (
        <div className="no-bar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
          {items.map((g, n) => (
            <motion.div
              key={g.id}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: Math.min(n, 6) * 0.04 }}
              className="w-[82vw] shrink-0 snap-start sm:w-[420px]"
            >
              <button
                type="button"
                onClick={() => setIndex(n)}
                aria-label={`Open: ${g.caption}`}
                className="lift group relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 text-left"
              >
                <Img
                  photo={g.photo}
                  sizes="(min-width: 640px) 420px, 82vw"
                  className="absolute inset-0 size-full transition-transform duration-700 ease-out-soft group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/15 to-transparent"
                />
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
                <span className="absolute inset-x-4 bottom-3.5 line-clamp-1 text-left text-[0.95rem] font-semibold">
                  {g.caption}
                </span>
              </button>
            </motion.div>
          ))}
        </div>
      )}

      {mode === 'desk' && (
        <div className="mt-10">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 text-xs text-mute">
            <span>Drag cards to rearrange · Click Front / Back to layer · Click caption or play to open</span>
            <button
              type="button"
              className="pill inline-flex items-center gap-1.5"
              onClick={() => {
                setStackOrder([])
                setResetKey((k) => k + 1)
              }}
            >
              <RotateCcw size={14} aria-hidden="true" />
              Reset deck
            </button>
          </div>

          <div
            ref={deckRef}
            key={`${tab}-${resetKey}`}
            className="glass relative grid min-h-[560px] grid-cols-1 gap-5 overflow-hidden rounded-3xl border border-white/10 p-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {items.map((g, n) => {
              const id = String(g.id)
              const tilt = tiltFor(g.id)
              return (
                <motion.div
                  key={g.id}
                  drag
                  dragConstraints={deckRef}
                  dragElastic={0.14}
                  dragMomentum={false}
                  onPointerDown={() => bringToFront(id)}
                  initial={{ opacity: 0, scale: 0.94, rotate: tilt * 1.5 }}
                  animate={{ opacity: 1, scale: 1, rotate: tilt }}
                  whileDrag={{ scale: 1.04, rotate: 0, cursor: 'grabbing' }}
                  transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                  style={{ zIndex: zIndexFor(id) }}
                  className="group relative cursor-grab touch-none rounded-2xl border border-white/15 bg-obsidian/90 p-2.5 shadow-2xl"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                    <Img
                      photo={g.photo}
                      sizes="(min-width: 1024px) 320px, (min-width: 640px) 50vw, 100vw"
                      className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-transparent"
                    />
                    {g.eastway && (
                      <span className="absolute top-2.5 right-2.5">
                        <EastwayStamp />
                      </span>
                    )}
                    {g.video && (
                      <button
                        type="button"
                        onClick={() => setIndex(n)}
                        aria-label={`Play video: ${g.caption}`}
                        className="glass-deep absolute top-1/2 left-1/2 grid size-12 -translate-1/2 place-items-center rounded-full text-teal"
                      >
                        <Play size={18} fill="currentColor" className="ml-0.5" />
                      </button>
                    )}
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-2 px-1">
                    <button
                      type="button"
                      onClick={() => setIndex(n)}
                      className="truncate text-left text-xs font-semibold text-ink hover:text-teal"
                    >
                      {g.caption}
                    </button>
                    <div className="flex shrink-0 gap-1">
                      <button
                        type="button"
                        title="Bring forward"
                        aria-label={`Bring ${g.caption} forward`}
                        onClick={(e) => {
                          e.stopPropagation()
                          bringToFront(id)
                        }}
                        className="rounded-md border border-white/10 bg-white/5 p-1 text-ink/80 hover:border-teal hover:text-teal"
                      >
                        <ArrowUpFromLine size={13} />
                      </button>
                      <button
                        type="button"
                        title="Send backward"
                        aria-label={`Send ${g.caption} backward`}
                        onClick={(e) => {
                          e.stopPropagation()
                          sendToBack(id)
                        }}
                        className="rounded-md border border-white/10 bg-white/5 p-1 text-ink/80 hover:border-teal hover:text-teal"
                      >
                        <ArrowDownToLine size={13} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      )}

      {index !== null && <Lightbox items={items} index={index} setIndex={setIndex} />}
    </section>
  )
}