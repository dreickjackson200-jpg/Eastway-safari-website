import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

interface NetworkInfo {
  saveData?: boolean
  effectiveType?: string
}

/** Poster only for data saver, slow connections and reduced motion. */
function posterOnly() {
  const net = (navigator as Navigator & { connection?: NetworkInfo }).connection
  return (
    matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !!net?.saveData ||
    /(^|-)(2g|3g)$/.test(net?.effectiveType ?? '')
  )
}

/**
 * Muted looping backdrop. The poster always renders first; the file loads only when the band
 * nears the viewport, phones get the small version, and playback stops off screen.
 */
export default function BackgroundVideo({
  name,
  position = '50% 50%',
  eager,
  controlClass = 'right-4 bottom-4',
}: {
  name: string
  position?: string
  eager?: boolean
  controlClass?: string
}) {
  const wrap = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [src, setSrc] = useState<string>()
  const [visible, setVisible] = useState(false)
  const [ready, setReady] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (posterOnly() || !wrap.current) return
    const small = matchMedia('(max-width: 767px)').matches
    const io = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting)
        if (entry.isIntersecting) setSrc(`/media/video/${name}${small ? '-sm' : ''}.mp4`)
      },
      { rootMargin: '200px' },
    )
    io.observe(wrap.current)
    return () => io.disconnect()
  }, [name])

  useEffect(() => {
    const el = video.current
    if (!el || !src) return
    if (visible && !paused) el.play().catch(() => {})
    else el.pause()
  }, [visible, paused, src])

  return (
    <>
      <div ref={wrap} aria-hidden="true" className="absolute inset-0 overflow-hidden bg-carbon">
        <img
          src={`/media/video/${name}.webp`}
          alt=""
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : 'auto'}
          style={{ objectPosition: position }}
          className="absolute inset-0 size-full object-cover"
        />
        {src && (
          <video
            ref={video}
            src={src}
            muted
            loop
            autoPlay
            playsInline
            preload="auto"
            tabIndex={-1}
            onPlaying={() => setReady(true)}
            style={{ objectPosition: position }}
            className={`absolute inset-0 size-full object-cover transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`}
          />
        )}
      </div>
      {ready && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Play background video' : 'Pause background video'}
          className={`glass-deep absolute z-10 grid size-11 place-items-center rounded-full text-ink/80 transition hover:border-teal hover:text-teal ${controlClass}`}
        >
          {paused ? <Play size={15} /> : <Pause size={15} />}
        </button>
      )}
    </>
  )
}
