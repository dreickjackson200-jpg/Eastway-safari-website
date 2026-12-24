import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import BackgroundVideo from '../components/BackgroundVideo'
import { Img, Reveal, SectionHead } from '../components/ui'
import { circuitProfile, destinations, packages, type DestinationId } from '../data/content'
import { plural } from '../lib/quote'

/** Elevation line for the circuit. Points sit at the centre of equal columns so labels align. */
function CircuitProfile() {
  const W = 1000
  const H = 200
  const y = (m: number) => H - 14 - ((m - 700) / 1700) * (H - 40)
  const pts = circuitProfile.map((p, n) => [(n + 0.5) * (W / circuitProfile.length), y(p.m)] as const)
  const line = pts.reduce((d, [px, py], n) => {
    if (!n) return `M0 ${py + 12} C${px * 0.5} ${py + 12} ${px * 0.6} ${py} ${px} ${py}`
    const [ox, oy] = pts[n - 1]
    const mid = (ox + px) / 2
    return `${d} C${mid} ${oy} ${mid} ${py} ${px} ${py}`
  }, '')
  const [lx, ly] = pts[pts.length - 1]
  const path = `${line} C${lx + 50} ${ly} ${lx + 60} ${ly + 10} ${W} ${ly + 10}`

  return (
    // The figure watches the viewport: a fully clipped child would never count as visible.
    <motion.figure initial="hidden" whileInView="drawn" viewport={{ once: true, amount: 0.4 }} className="mt-12 lg:mt-20">
      <motion.div
        variants={{ hidden: { clipPath: 'inset(-20% 100% -20% 0%)' }, drawn: { clipPath: 'inset(-20% 0% -20% 0%)' } }}
        transition={{ duration: 2, ease: [0.65, 0, 0.35, 1] }}
        className="relative h-28 sm:h-40"
        aria-hidden="true"
      >
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
          <defs>
            <linearGradient id="profile-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#00f5a0" stopOpacity="0.3" />
              <stop offset="1" stopColor="#00f5a0" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${path} V${H} H0 Z`} fill="url(#profile-fill)" />
          <path d={path} fill="none" stroke="#00f5a0" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
        {pts.map(([px, py], n) => (
          <span key={n} className="absolute size-3 -translate-1/2 rounded-full border-2 border-obsidian bg-lava shadow-[0_0_14px_2px_rgb(255_107_0/0.7)]" style={{ left: `${(px / W) * 100}%`, top: `${(py / H) * 100}%` }} />
        ))}
      </motion.div>
      <figcaption>
        <span className="sr-only">Approximate elevation of each stop on the Northern Circuit.</span>
        <ul className="grid grid-cols-5 border-t border-white/20 pt-3 text-center">
          {circuitProfile.map((p) => (
            <li key={p.name} className="px-0.5">
              <div className="text-[0.7rem] font-semibold sm:text-base">{p.name}</div>
              <div className="font-mono text-[0.68rem] text-teal sm:text-sm">~{p.m.toLocaleString('en-US')}m</div>
            </li>
          ))}
        </ul>
      </figcaption>
    </motion.figure>
  )
}

const spans: Record<DestinationId, string> = {
  serengeti: 'sm:col-span-2 lg:col-span-7 lg:row-span-2 min-h-[26rem] lg:min-h-0',
  ngorongoro: 'min-h-72 lg:min-h-0 lg:col-span-5',
  tarangire: 'min-h-72 lg:min-h-0 lg:col-span-5',
  kilimanjaro: 'min-h-72 lg:min-h-0 lg:col-span-4',
  manyara: 'min-h-72 lg:min-h-0 lg:col-span-4',
  arusha: 'min-h-72 lg:min-h-0 sm:col-span-2 lg:col-span-4',
  zanzibar: 'min-h-72 lg:min-h-0 sm:col-span-2 lg:col-span-12',
}

export default function Destinations({ onPick }: { onPick: (id: DestinationId) => void }) {
  return (
    <section id="destinations">
      <div className="relative">
        <BackgroundVideo name="savanna-aerial" position="50% 70%" />
        <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(0deg,#07100e_0%,rgb(5_10_9/0.55)_45%,rgb(5_10_9/0.6)_75%,#050a09_100%)]" />
        <div aria-hidden="true" className="scanlines absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-5 pt-28 pb-40 sm:px-8 lg:pt-40 lg:pb-56">
          <SectionHead title="The Northern Circuit">
            <span className="text-ink/90">Four parks and one mountain, all reached by road from Arusha. This is the climb and drop between them.</span>
          </SectionHead>
          <CircuitProfile />
        </div>
      </div>

      <ul className="relative mx-auto -mt-24 grid max-w-7xl gap-4 px-5 sm:grid-cols-2 sm:px-8 lg:-mt-36 lg:auto-rows-[18rem] lg:grid-cols-12">
        {destinations.map((d, n) => {
          const count = packages.filter((p) => p.stops.includes(d.id)).length
          const large = d.id === 'serengeti'
          return (
            <li key={d.id} className={`flex ${spans[d.id]}`}>
              <Reveal delay={(n % 3) * 0.07} className="flex w-full">
                <button type="button" onClick={() => onPick(d.id)} className="lift group relative flex w-full flex-col justify-end overflow-hidden rounded-2xl border border-white/12 text-left">
                  <Img photo={d.photo} sizes={large ? '(min-width: 1024px) 720px, 100vw' : '(min-width: 1024px) 500px, 100vw'} className="absolute inset-0 size-full brightness-90 transition-transform duration-700 ease-out-soft group-hover:scale-105" />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/45 to-obsidian/10" />
                  <span className="absolute inset-x-4 top-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="badge glass-deep border-teal/45! font-mono text-teal! shadow-[0_0_22px_-4px_rgb(0_245_160/0.6)]">{d.tag}</span>
                    <span className="badge glass-deep font-mono">{d.coords}</span>
                  </span>
                  <span className="relative block p-5 lg:p-6">
                    <span className={`block font-display font-semibold tracking-tight ${large ? 'text-4xl lg:text-5xl' : 'text-2xl'}`}>{d.name}</span>
                    <span className={`mt-2 block leading-relaxed text-ink/85 ${large ? 'max-w-md text-lg' : 'text-[0.95rem]'}`}>{d.text}</span>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-teal">
                      See {plural(count, 'package')}
                      <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </span>
                </button>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
