import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Check, ChevronDown, ExternalLink, X } from 'lucide-react'
import { EastwayStamp, Img, SectionHead } from '../components/ui'
import { TrustBadges } from '../components/TrustBadges'
import { RATES_ARE_DRAFT, company, destinations, packages, styleLabel, styles, type DestinationId, type Style, type TravelPackage } from '../data/content'
import { plural, usd, useQuote } from '../lib/quote'

const BUDGET_FLOOR_DAILY_RATE = 240

const BUDGET_STYLES = new Set<Style>([
  'budget' as Style,
  'day-trip' as Style,
])

function effectiveDailyRate(pkg: TravelPackage): number {
  const base = pkg.rate ?? BUDGET_FLOOR_DAILY_RATE
  const label = styleLabel[pkg.style]?.toLowerCase() ?? ''
  if (BUDGET_STYLES.has(pkg.style) || label.includes('budget') || label.includes('day trip')) {
    return Math.max(base, BUDGET_FLOOR_DAILY_RATE)
  }
  return base
}

function Card({ pkg }: { pkg: TravelPackage }) {
  const { quote, selectPackage } = useQuote()
  const selected = quote.packageId === pkg.id
  const dailyRate = effectiveDailyRate(pkg)
  const estTotal = Math.round(dailyRate * Math.max(1, pkg.days || 1))
  const floored = dailyRate > pkg.rate

  return (
    <article className={`glass lift group flex h-full flex-col overflow-hidden rounded-2xl ${selected ? 'border-teal/60!' : ''}`}>
      <div className="relative aspect-[16/10] overflow-hidden">
        <Img photo={pkg.photo} sizes="(min-width: 1280px) 300px, (min-width: 640px) 50vw, 100vw" className="size-full contrast-[1.06] transition-transform duration-700 ease-out-soft group-hover:scale-[1.06]" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-obsidian/35" />
        <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          <span className="badge glass-deep">{styleLabel[pkg.style]}</span>
          {pkg.eastway && <EastwayStamp />}
        </div>
        <span className="badge glass-deep absolute bottom-3 left-3 font-mono text-teal!">{plural(pkg.days, 'DAY', 'DAYS')}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl leading-tight">{pkg.name}</h3>
        <p className="mt-2.5 font-mono text-xs leading-relaxed text-teal/90">
          {pkg.route.map((stop, n) => (
            <span key={n}>
              {n > 0 && <span className="text-lava"> → </span>}
              {stop}
            </span>
          ))}
        </p>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-mute">{pkg.summary}</p>
        <details className="group/it mt-4 rounded-xl border border-white/12 bg-obsidian/40">
          <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-semibold [&::-webkit-details-marker]:hidden">
            Day-by-day itinerary
            <ChevronDown size={16} className="text-mute transition-transform group-open/it:rotate-180" aria-hidden="true" />
          </summary>
          <ol className="grid gap-2 px-4 pb-4 text-sm leading-relaxed text-mute">
            {pkg.itinerary.map((day, n) => (
              <li key={n} className="flex gap-3">
                <span className="w-12 flex-none font-mono text-xs leading-6 text-teal">Day {n + 1}</span>
                <span>{day}</span>
              </li>
            ))}
          </ol>
        </details>
        <div className="mt-auto pt-6">
          <div className="flex items-baseline justify-between gap-2">
            <p className="font-mono">
              <span className="text-3xl font-bold tracking-tight text-amber">{usd(dailyRate)}</span>
              <span className="text-xs text-mute"> / guest / day</span>
            </p>
            {floored && (
              <span className="rounded-md border border-teal/35 bg-teal/10 px-2 py-0.5 font-mono text-[11px] text-teal">
                $240 floor
              </span>
            )}
          </div>
          <p className="mt-1 font-mono text-xs text-ink/85">
            Est. {usd(estTotal)} for {plural(pkg.days, 'day')} · 1 guest base
          </p>
          <a
            href="#quote"
            onClick={() => selectPackage(pkg.id)}
            aria-label={`Book ${pkg.name}`}
            className={`btn mt-4 w-full ${selected ? 'border border-teal/50 bg-teal/10 text-teal' : 'btn-ghost'}`}
          >
            {selected ? (
              <>
                <Check size={17} /> In your quote
              </>
            ) : (
              <>
                Book this <ArrowRight size={17} className="btn-arrow" />
              </>
            )}
          </a>
        </div>
      </div>
    </article>
  )
}

function GetYourGuideCard() {
  return (
    <article className="glass lift flex h-full flex-col justify-between gap-6 rounded-2xl p-6">
      <div>
        <span className="badge glass-deep">GetYourGuide</span>
        <h3 className="mt-5 text-2xl leading-tight text-balance">{"Not found what you're looking for? Book from GetYourGuide"}</h3>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-mute">
          Browse our tours and day trips on GetYourGuide and book them there.
        </p>
      </div>
      <div className="grid gap-4">
        <TrustBadges compact />
        <a
          href={company.getYourGuideUrl}
          target="_blank"
          rel="noreferrer"
          aria-label="Book from GetYourGuide (opens in a new tab)"
          className="btn btn-light w-full"
        >
          Book from GetYourGuide <ExternalLink size={16} aria-hidden="true" />
        </a>
      </div>
    </article>
  )
}

export default function Packages({ stop, clearStop }: { stop: DestinationId | null; clearStop: () => void }) {
  const [style, setStyle] = useState<Style | null>(null)
  const byStop = useMemo(() => packages.filter((p) => !stop || p.stops.includes(stop)), [stop])
  const active = style && byStop.some((p) => p.style === style) ? style : null
  const shown = byStop.filter((p) => !active || p.style === active)
  const stopName = destinations.find((d) => d.id === stop)?.name

  return (
    <section id="packages" className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <SectionHead title="Pick a route, then change it.">
        Eight starting points out of Arusha. Every one can be made longer, shorter, or moved to suit your flights.
      </SectionHead>

      {RATES_ARE_DRAFT && (
        <p className="mt-6 inline-flex items-start gap-3 rounded-xl border border-amber/35 bg-amber/10 px-4 py-3 text-sm text-ink">
          <span className="mt-1.5 size-2 flex-none rounded-full bg-amber" aria-hidden="true" />
          Draft itineraries and guide rates. Eastway confirms the final price before you pay anything.
        </p>
      )}

      <div role="group" aria-label="Filter packages by style" className="no-bar -mx-5 mt-8 flex gap-2 overflow-x-auto px-5 py-1 sm:mx-0 sm:flex-wrap sm:px-0">
        <button type="button" className="pill" aria-pressed={!active} onClick={() => setStyle(null)}>
          All
        </button>
        {styles
          .filter((s) => byStop.some((p) => p.style === s))
          .map((s) => (
            <button key={s} type="button" className="pill" aria-pressed={active === s} onClick={() => setStyle(s)}>
              {styleLabel[s]}
            </button>
          ))}
        {stopName && (
          <button type="button" onClick={clearStop} className="pill flex items-center gap-2 border-lava/60! text-[#ffa36b]!" aria-label={`Remove destination filter: ${stopName}`}>
            {stopName} <X size={15} />
          </button>
        )}
      </div>
      <p className="sr-only" aria-live="polite">
        {plural(shown.length, 'package')} shown
      </p>

      <ul className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((pkg) => (
            <motion.li key={pkg.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
              <Card pkg={pkg} />
            </motion.li>
          ))}
          <motion.li key="getyourguide" layout transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>
            <GetYourGuideCard />
          </motion.li>
        </AnimatePresence>
      </ul>
    </section>
  )
}
