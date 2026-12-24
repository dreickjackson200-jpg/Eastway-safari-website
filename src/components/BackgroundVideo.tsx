import { useEffect, useRef, useState } from 'react'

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
 * Muted, always-looping backdrop with no controls. The poster renders first; the file loads
 * when the band nears the viewport, and phones get the small version.
 */
export default function BackgroundVideo({
  name,
  position = '50% 50%',
  eager,
}: {
  name: string
  position?: string
  eager?: boolean
}) {
  const wrap = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [src, setSrc] = useState<string>()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (posterOnly() || !wrap.current) return
    const small = matchMedia('(max-width: 767px)').matches
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSrc(`/media/video/${name}${small ? '-sm' : ''}.mp4`)
          io.disconnect()
        }
      },
      { rootMargin: '200px' },
    )
    io.observe(wrap.current)
    return () => io.disconnect()
  }, [name])

  useEffect(() => {
    if (!src) return
    const resume = () => {
      if (!document.hidden) video.current?.play().catch(() => {})
    }
    resume()
    document.addEventListener('visibilitychange', resume)
    return () => document.removeEventListener('visibilitychange', resume)
  }, [src])

  /** Browsers can pause muted video (power saving, tab switches); start it again straight away. */
  const keepPlaying = (e: { currentTarget: HTMLVideoElement }) => {
    const v = e.currentTarget
    if (!document.hidden) {
      if (v.ended) v.currentTime = 0
      v.play().catch(() => {})
    }
  }

  return (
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
          onPause={keepPlaying}
          onEnded={keepPlaying}
          style={{ objectPosition: position }}
          className={`absolute inset-0 size-full object-cover transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`}
        />
      )}
    </div>
  )
}
