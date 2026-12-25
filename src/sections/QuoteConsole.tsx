import { useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BedDouble, Check, LoaderCircle, MountainSnow, PlaneLanding, Sunrise, TreePalm, TriangleAlert, Users } from 'lucide-react'
import BackgroundVideo from '../components/BackgroundVideo'
import { Counter, Reveal, SectionHead, Switch, WhatsAppIcon } from '../components/ui'
import { RATES_ARE_DRAFT, addOns, company, packages, parks, styles, tents, type AddOnId } from '../data/content'
import { CUSTOM_PACKAGE, LIMITS, addOnNames, formatDate, packageLabel, parkNames, plural, quoteMessage, usd, useQuote, whatsappLink, type Quote } from '../lib/quote'

type Errors = Partial<Record<keyof Quote, string>>
type Status = 'idle' | 'sending' | 'sent' | 'error'

const addOnIcons: Record<AddOnId, typeof Users> = {
  transfer: PlaneLanding,
  balloon: Sunrise,
  maasai: Users,
  'extra-night': BedDouble,
  zanzibar: TreePalm,
  'day-hike': MountainSnow,
}

const STYLE_DAILY_RATES: Record<string, number> = {
  'Private 4x4': 299,
  'Day Trips': 219,
  'Day trip': 219,
  'Budget Camping': 201,
  'Budget camping': 201,
  'Mid-Range Lodge': 340,
  'Mid-range lodge': 340,
  Luxury: 713,
  'Kilimanjaro Combo': 391,
  'Kilimanjaro combo': 391,
}

const TENT_MULTIPLIER: Record<string, number> = {
  Single: 1.25,
  Double: 1,
  Twin: 1,
  Family: 0.92,
}

const today = () => {
  const d = new Date()
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

function validate(q: Quote): Errors {
  const e: Errors = {}
  if (!q.startDate) e.startDate = q.flexible ? 'Pick a rough start date. We know it can move.' : 'Pick a start date.'
  else if (q.startDate < today()) e.startDate = 'That date has passed. Pick a later one.'
  if (q.children > 0 && !q.childAges.trim()) e.childAges = 'Add each child’s age.'
  if (!q.name.trim()) e.name = 'Add your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(q.email.trim())) e.email = 'Add an email address we can reply to.'
  if (!/^\+[\d\s()-]{7,}$/.test(q.whatsapp.trim())) e.whatsapp = 'Start with your country code, for example +44.'
  if (!q.country.trim()) e.country = 'Add your country of residence.'
  return e
}

function Panel({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <Reveal>
      <fieldset className="glass-deep min-w-0 rounded-2xl p-5 sm:p-8">
        <legend className="sr-only">{title}</legend>
        <div aria-hidden="true" className="mb-6 flex items-baseline gap-4 border-b border-white/10 pb-5">
          <span className="font-mono text-sm font-semibold text-teal">{n}</span>
          <span className="font-display text-2xl font-semibold tracking-tight">{title}</span>
        </div>
        <div className="grid gap-6">{children}</div>
      </fieldset>
    </Reveal>
  )
}

function Field({ id, label, optional, error, children }: { id: string; label: string; optional?: boolean; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-semibold">
        {label} {optional && <span className="font-normal text-mute">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm font-medium text-[#ff9d80]">
          {error}
        </p>
      )}
    </div>
  )
}

export default function QuoteConsole() {
  const ctx = useQuote()
  const { quote, pkg, guests, total, set, selectPackage, selectStyle, toggleAddOn, togglePark } = ctx
  const [selectedStyle, setSelectedStyle] = useState<string>(pkg?.style ?? styles[0] ?? 'Private 4x4')
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const form = useRef<HTMLFormElement>(null)

  const activeStyle = pkg?.style ?? selectedStyle
  const tentMultiplier = TENT_MULTIPLIER[quote.tent] ?? 1

  const pricing = useMemo(() => {
    const hasSelection = Boolean(pkg || ctx.isCustom)
    if (!hasSelection) return null

    const safeDays = Math.max(1, quote.days || 1)
    const effectiveGuests = Math.max(1, quote.adults + quote.children * 0.65)
    const rate = ctx.isCustom
      ? (STYLE_DAILY_RATES[activeStyle] ?? 240)
      : (pkg?.rate ?? STYLE_DAILY_RATES[activeStyle] ?? 240)

    const computedTotal = ctx.isCustom
      ? Math.round(rate * safeDays * effectiveGuests * tentMultiplier)
      : Math.round((total || rate * safeDays * Math.max(1, guests)) * tentMultiplier)

    return { rate, safeDays, computedTotal }
  }, [pkg, ctx.isCustom, quote.days, quote.adults, quote.children, guests, activeStyle, tentMultiplier, total])

  const handlePackageChange = (nextId: string) => {
    selectPackage(nextId)
    const matched = packages.find((p) => p.id === nextId)
    if (matched?.style) setSelectedStyle(matched.style)
  }

  const handleStyleClick = (styleName: string) => {
    setSelectedStyle(styleName)
    selectStyle(styleName)
  }

  /** Text-like inputs share value, change handler and error wiring. */
  const bind = (key: 'startDate' | 'childAges' | 'flight' | 'name' | 'email' | 'whatsapp' | 'country' | 'notes') => ({
    id: `q-${key}`,
    value: quote[key],
    'aria-invalid': errors[key] ? true : undefined,
    'aria-describedby': errors[key] ? `q-${key}-error` : undefined,
    onChange: (e: { target: { value: string } }) => {
      set(key, e.target.value)
      if (errors[key]) setErrors(({ [key]: _, ...rest }) => rest)
    },
    className: 'field',
  })

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const found = validate(quote)
    setErrors(found)
    const firstBad = (['startDate', 'childAges', 'name', 'email', 'whatsapp', 'country'] as const).find((k) => found[k])
    if (firstBad) {
      const el = document.getElementById(`q-${firstBad}`)
      el?.focus({ preventScroll: true })
      el?.scrollIntoView({ block: 'center' })
      return
    }
    setStatus('sending')
    const honeypot = (form.current?.elements.namedItem('bot-field') as HTMLInputElement | null)?.value ?? ''
    const body = new URLSearchParams({
      'form-name': 'booking-request',
      'bot-field': honeypot,
      name: quote.name.trim(),
      email: quote.email.trim(),
      whatsapp: quote.whatsapp.trim(),
      country: quote.country.trim(),
      package: packageLabel(ctx),
      style: activeStyle,
      'start-date': quote.startDate,
      'flexible-dates': quote.flexible ? 'Yes' : 'No',
      days: String(quote.days),
      adults: String(quote.adults),
      children: String(quote.children),
      'children-ages': quote.children ? quote.childAges.trim() : '',
      accommodation: quote.tent,
      'add-ons': addOnNames(quote.addOns).join(', ') || 'None',
      parks: ctx.isCustom ? parkNames(quote.parks).join(', ') || 'None' : 'Package route',
      flight: quote.flight.trim(),
      estimate: pricing ? `${usd(pricing.computedTotal)} (${usd(pricing.rate)} x ${pricing.safeDays} days x ${tentMultiplier}x ${quote.tent})` : 'Priced in reply',
      notes: quote.notes.trim(),
    })
    try {
      const res = await fetch('/__forms.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      })
      setStatus(res.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  const rows: [string, string][] = [
    ['Style', activeStyle],
    ['Start', `${formatDate(quote.startDate) || 'Not set'}${quote.flexible ? ' ±' : ''}`],
    ['Guests', `${plural(quote.adults, 'adult')}${quote.children ? `, ${plural(quote.children, 'child', 'children')}` : ''}`],
    ['Room or tent', quote.tent],
    ['Add-ons', quote.addOns.length ? String(quote.addOns.length) : 'None'],
  ]

  return (
    <section id="quote" className="relative">
      <div aria-hidden="true" className="absolute inset-0">
        <div className="sticky top-0 h-svh">
          <BackgroundVideo name="sunset-tree" position="60% 50%" />
          <div className="absolute inset-0 bg-obsidian/60" />
          <div className="scanlines absolute inset-0" />
        </div>
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-obsidian to-transparent" />

      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <SectionHead title="Build your quote">
          <span className="text-ink/90">Set the trip and watch the estimate move. A person in Arusha reads every request and replies with the final price.</span>
        </SectionHead>

        {status === 'sent' ? (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} role="status" className="glass-deep mt-12 max-w-2xl rounded-2xl p-8 sm:p-10">
            <span className="grid size-14 place-items-center rounded-full bg-teal text-obsidian">
              <Check size={28} strokeWidth={2.6} />
            </span>
            <h3 className="mt-6 text-3xl">Request sent. Thank you, {quote.name.trim().split(/\s+/)[0]}.</h3>
            <p className="mt-4 text-lg leading-relaxed text-mute">
              We have your {quote.days}-day {packageLabel(ctx)} for {plural(guests, 'guest')}
              {pricing ? `, estimated at ${usd(pricing.computedTotal)}` : ''}. We will reply to {quote.email}.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={whatsappLink(quoteMessage(ctx))} target="_blank" rel="noreferrer" className="btn btn-ghost">
                <WhatsAppIcon /> Continue on WhatsApp
              </a>
              <button type="button" className="btn btn-ghost" onClick={() => setStatus('idle')}>
                Edit and send again
              </button>
            </div>
          </motion.div>
        ) : (
          <form ref={form} name="booking-request" onSubmit={submit} noValidate className="mt-12 grid items-start gap-6 lg:grid-cols-[1fr_22.5rem]">
            <p hidden>
              <label>
                Leave this empty <input name="bot-field" tabIndex={-1} autoComplete="off" />
              </label>
            </p>

            <div className="grid min-w-0 gap-6">
              <Panel n="01" title="Trip Parameters">
                <Field id="q-package" label="Package">
                  <select id="q-package" className="field" value={quote.packageId} onChange={(e) => handlePackageChange(e.target.value)}>
                    <option value="" disabled>
                      Select a package
                    </option>
                    {packages.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}, {plural(p.days, 'day')}, {usd(p.rate)}/day
                      </option>
                    ))}
                    <option value={CUSTOM_PACKAGE}>Custom trip</option>
                  </select>
                </Field>
                <div role="group" aria-labelledby="style-label">
                  <div id="style-label" className="mb-3 font-semibold">
                    Safari style
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {styles.map((s) => (
                      <button key={s} type="button" className="pill" aria-pressed={activeStyle === s} onClick={() => handleStyleClick(s)}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid gap-6 md:grid-cols-2 md:items-end">
                  <Field id="q-startDate" label="Start date" error={errors.startDate}>
                    <input type="date" min={today()} {...bind('startDate')} />
                  </Field>
                  <Switch label="My dates are flexible" checked={quote.flexible} onChange={(v) => set('flexible', v)} />
                </div>
                <Counter label="Days" hint={pkg ? `Usual length: ${pkg.days}` : 'Pick a package to see its usual length'} value={quote.days} min={LIMITS.days[0]} max={LIMITS.days[1]} onChange={(n) => set('days', n)} />
                <AnimatePresence initial={false}>
                  {ctx.isCustom && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      role="group"
                      aria-labelledby="parks-label"
                      aria-describedby="parks-hint"
                      className="overflow-hidden"
                    >
                      <div id="parks-label" className="font-semibold">
                        Custom park selection
                      </div>
                      <p id="parks-hint" className="mt-1 mb-3 text-sm text-mute">
                        Optional. Tick the parks you want and we will shape the route around them.
                      </p>
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                        {parks.map((p) => {
                          const on = quote.parks.includes(p.id)
                          return (
                            <label
                              key={p.id}
                              className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm font-semibold transition-colors has-focus-visible:outline-2 has-focus-visible:outline-teal ${on ? 'border-teal/60 bg-teal/10' : 'border-white/12 bg-obsidian/50 hover:border-white/35'}`}
                            >
                              <input type="checkbox" name="parks" value={p.id} checked={on} onChange={() => togglePark(p.id)} className="sr-only" />
                              <span className={`grid size-5 flex-none place-items-center rounded-md border transition-colors ${on ? 'border-teal bg-teal text-obsidian' : 'border-white/25'}`} aria-hidden="true">
                                {on && <Check size={13} strokeWidth={3} />}
                              </span>
                              {p.name}
                            </label>
                          )
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Panel>

              <Panel n="02" title="Group & Setup">
                <div className="grid gap-4 md:grid-cols-2">
                  <Counter label="Adults" value={quote.adults} min={LIMITS.adults[0]} max={LIMITS.adults[1]} onChange={(n) => set('adults', n)} />
                  <Counter label="Children" hint="Under 16" value={quote.children} min={LIMITS.children[0]} max={LIMITS.children[1]} onChange={(n) => set('children', n)} />
                </div>
                <AnimatePresence initial={false}>
                  {quote.children > 0 && (
                    <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                      <Field id="q-childAges" label="Children’s ages" error={errors.childAges}>
                        <input type="text" placeholder="7, 11" {...bind('childAges')} />
                      </Field>
                    </motion.div>
                  )}
                </AnimatePresence>
                <div role="radiogroup" aria-labelledby="tent-label">
                  <div id="tent-label" className="mb-3 font-semibold">
                    Room or tent
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {tents.map((t) => (
                      <label key={t} className="pill grid place-items-center rounded-xl!">
                        <input type="radio" name="tent" value={t} checked={quote.tent === t} onChange={() => set('tent', t)} className="sr-only" />
                        {t}
                      </label>
                    ))}
                  </div>
                </div>
              </Panel>

              <Panel n="03" title="Mission Add-Ons">
                <div className="grid gap-3 sm:grid-cols-2">
                  {addOns.map((a) => {
                    const Icon = addOnIcons[a.id]
                    const on = quote.addOns.includes(a.id)
                    return (
                      <button
                        key={a.id}
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggleAddOn(a.id)}
                        className={`flex items-center gap-4 rounded-xl border p-4 text-left transition duration-200 active:scale-[0.98] ${on ? 'border-teal/60 bg-teal/10' : 'border-white/12 bg-obsidian/50 hover:border-white/35'}`}
                      >
                        <Icon size={24} strokeWidth={1.6} className={`flex-none transition-colors ${on ? 'text-teal' : 'text-mute'}`} aria-hidden="true" />
                        <span className="flex-1">
                          <span className="block leading-snug font-semibold">{a.name}</span>
                          <span className="mt-0.5 block text-sm text-mute">{a.detail}</span>
                        </span>
                        <span className={`grid size-6 flex-none place-items-center rounded-md border transition-colors ${on ? 'border-teal bg-teal text-obsidian' : 'border-white/25'}`} aria-hidden="true">
                          {on && <Check size={15} strokeWidth={3} />}
                        </span>
                      </button>
                    )
                  })}
                </div>
                <p className="text-sm text-mute">Add-ons are priced in our reply, so they are not in the estimate.</p>
                <Field id="q-flight" label="Arrival flight number" optional>
                  <input type="text" placeholder="KL 569" autoComplete="off" {...bind('flight')} />
                </Field>
              </Panel>

              <Panel n="04" title="Guest Details">
                <div className="grid gap-6 md:grid-cols-2">
                  <Field id="q-name" label="Full name" error={errors.name}>
                    <input type="text" autoComplete="name" {...bind('name')} />
                  </Field>
                  <Field id="
