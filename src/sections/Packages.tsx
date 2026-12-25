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
          target
