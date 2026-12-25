import { useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { BedDouble, Check, LoaderCircle, MountainSnow, PlaneLanding, Sunrise, TreePalm, TriangleAlert, Users } from 'lucide-react'
import BackgroundVideo from '../components/BackgroundVideo'
import { Counter, Reveal, SectionHead, Switch, WhatsAppIcon } from '../components/ui'
import { RATES_ARE_DRAFT, addOns, company, packages, parks, styles, tents, type AddOnId } from '../data/content'
import { CUSTOM_PACKAGE, LIMITS, addOnNames, formatDate, packageLabel, parkNames, plural, quoteMessage, usd, useQuote, whatsappLink, type Quote } from '../lib/quote'

type Errors = Partial<Record<keyof Quote, string>>
type Status = 'idle' | 'sending' | 'sent' | 'error'
type SafariStyle = (typeof styles)[number]

interface CountryOption {
  code: string
  name: string
  dial: string
}

const COUNTRIES: CountryOption[] = [
  { code: 'TZ', name: 'Tanzania', dial: '+255' },
  { code: 'KE', name: 'Kenya', dial: '+254' },
  { code: 'UG', name: 'Uganda', dial: '+256' },
  { code: 'RW', name: 'Rwanda', dial: '+250' },
  { code: 'ZA', name: 'South Africa', dial: '+27' },
  { code: 'US', name: 'United States', dial: '+1' },
  { code: 'GB', name: 'United Kingdom', dial: '+44' },
  { code: 'CA', name: 'Canada', dial: '+1' },
  { code: 'DE', name: 'Germany', dial: '+49' },
  { code: 'FR', name: 'France', dial: '+33' },
  { code: 'NL', name: 'Netherlands', dial: '+31' },
  { code: 'IT', name: 'Italy', dial: '+39' },
  { code: 'ES', name: 'Spain', dial: '+34' },
  { code: 'CH', name: 'Switzerland', dial: '+41' },
  { code: 'AT', name: 'Austria', dial: '+43' },
  { code: 'BE', name: 'Belgium', dial: '+32' },
  { code: 'SE', name: 'Sweden', dial: '+46' },
  { code: 'NO', name: 'Norway', dial: '+47' },
  { code: 'DK', name: 'Denmark', dial: '+45' },
  { code: 'FI', name: 'Finland', dial: '+358' },
  { code: 'IE', name: 'Ireland', dial: '+353' },
  { code: 'PT', name: 'Portugal', dial: '+351' },
  { code: 'PL', name: 'Poland', dial: '+48' },
  { code: 'AU', name: 'Australia', dial: '+61' },
  { code: 'NZ', name: 'New Zealand', dial: '+64' },
  { code: 'AE', name: 'United Arab Emirates', dial: '+971' },
  { code: 'SA', name: 'Saudi Arabia', dial: '+966' },
  { code: 'QA', name: 'Qatar', dial: '+974' },
  { code: 'IN', name: 'India', dial: '+91' },
  { code: 'CN', name: 'China', dial: '+86' },
  { code: 'JP', name: 'Japan', dial: '+81' },
  { code: 'KR', name: 'South Korea', dial: '+82' },
  { code: 'SG', name: 'Singapore', dial: '+65' },
  { code: 'BR', name: 'Brazil', dial: '+55' },
  { code: 'MX', name: 'Mexico', dial: '+52' },
  { code: 'NG', name: 'Nigeria', dial: '+234' },
  { code: 'GH', name: 'Ghana', dial: '+233' },
  { code: 'ET', name: 'Ethiopia', dial: '+251' },
  { code: 'EG', name: 'Egypt', dial: '+20' },
  { code: 'MA', name: 'Morocco', dial: '+212' },
  { code: 'IL', name: 'Israel', dial: '+972' },
  { code: 'TR', name: 'Turkey', dial: '+90' },
]

const BUDGET_FLOOR_DAILY_RATE = 240
const WEB3FORMS_ACCESS_KEY =
  import.meta.env.VITE_WEB3FORMS_KEY ?? '19557983-11c5-4408-a252-e6ffae16431d'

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
  'Day Trips': BUDGET_FLOOR_DAILY_RATE,
  'Day trip': BUDGET_FLOOR_DAILY_RATE,
  'Budget Camping': BUDGET_FLOOR_DAILY_RATE,
  'Budget camping': BUDGET_FLOOR_DAILY_RATE,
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

function splitDial(raw: string): { dial: string; local: string } {
  const trimmed = raw.trim()
  if (!trimmed) return { dial: '+255', local: '' }
  const sorted = [...COUNTRIES].sort((a, b) => b.dial.length - a.dial.length)
  const matched = sorted.find((c) => trimmed.startsWith(c.dial))
  if (matched) {
    return { dial: matched.dial, local: trimmed.slice(matched.dial.length).trim() }
  }
  return { dial: '+255', local: trimmed.replace(/^\+\d+\s*/, '') }
}

function validate(q: Quote): Errors {
  const e: Errors = {}
  if (!q.startDate) e.startDate = q.flexible ? 'Pick a rough start date. We know it can move.' : 'Pick a start date.'
  else if (q.startDate < today()) e.startDate = 'That date has passed. Pick a later one.'
  if (q.children > 0 && !q.childAges.trim()) e.childAges = 'Add each child’s age.'
  if (!q.name.trim()) e.name = 'Add your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(q.email.trim())) e.email = 'Add an email address we can reply to.'
  if (!/^\+\d[\d\s()-]{6,}$/.test(q.whatsapp.trim())) e.whatsapp = 'Select a country code and enter your WhatsApp number.'
  if (!q.country.trim()) e.country = 'Select your country of residence.'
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
  const initialPhone = splitDial(quote.whatsapp)
  const [selectedStyle, setSelectedStyle] = useState<string>(pkg?.style ?? styles[0] ?? 'Private 4x4')
  const [dialCode, setDialCode] = useState<string>(initialPhone.dial)
  const [whatsappLocal, setWhatsappLocal] = useState<string>(initialPhone.local)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const form = useRef<HTMLFormElement>(null)

  const activeStyle = pkg?.style ?? selectedStyle
  const tentMultiplier = TENT_MULTIPLIER[quote.tent] ?? 1

  const customParks = useMemo(() => {
    const hasZanzibar = parks.some((p) => String(p.id).toLowerCase() === 'zanzibar' || p.name.toLowerCase().includes('zanzibar'))
    if (hasZanzibar) return parks
    return [...parks, { id: 'zanzibar' as (typeof parks)[number]['id'], name: 'Zanzibar' }]
  }, [])

  const pricing = useMemo(() => {
    const hasSelection = Boolean(pkg || ctx.isCustom)
    if (!hasSelection) return null

    const safeDays = Math.max(1, quote.days || 1)
    const effectiveGuests = Math.max(1, quote.adults + quote.children * 0.65)
    const styleRate = Math.max(STYLE_DAILY_RATES[activeStyle] ?? BUDGET_FLOOR_DAILY_RATE, BUDGET_FLOOR_DAILY_RATE)
    const rate = ctx.isCustom
      ? styleRate
      : Math.max(pkg?.rate ?? BUDGET_FLOOR_DAILY_RATE, BUDGET_FLOOR_DAILY_RATE)

    const packageFloorTotal = rate * safeDays * Math.max(1, guests)
    const computedTotal = ctx.isCustom
      ? Math.round(rate * safeDays * effectiveGuests * tentMultiplier)
      : Math.round(Math.max(total || 0, packageFloorTotal) * tentMultiplier)

    return { rate, safeDays, computedTotal }
  }, [pkg, ctx.isCustom, quote.days, quote.adults, quote.children, guests, activeStyle, tentMultiplier, total])

  const handlePackageChange = (nextId: string) => {
    selectPackage(nextId)
    const matched = packages.find((p) => p.id === nextId)
    if (matched?.style) setSelectedStyle(matched.style)
  }

  const handleStyleClick = (styleName: SafariStyle) => {
    setSelectedStyle(styleName)
    selectStyle(styleName)
  }

  const syncWhatsApp = (nextDial: string, nextLocal: string) => {
    const cleaned = nextLocal.replace(/[^\d\s()-]/g, '').trimStart()
    setDialCode(nextDial)
    setWhatsappLocal(cleaned)
    set('whatsapp', cleaned ? `${nextDial}${cleaned.replace(/\s+/g, '')}` : '')
    if (errors.whatsapp) setErrors(({ whatsapp: _, ...rest }) => rest)
  }

  const handleCountryChange = (countryName: string) => {
    set('country', countryName)
    if (errors.country) setErrors(({ country: _, ...rest }) => rest)
    const found = COUNTRIES.find((c) => c.name === countryName)
    if (found) syncWhatsApp(found.dial, whatsappLocal)
  }

  const bind = (key: 'startDate' | 'childAges' | 'flight' | 'name' | 'email' | 'country' | 'notes') => ({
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
    if (honeypot.trim()) {
      setStatus('sent')
      return
    }

    const estimateText = pricing
      ? `${usd(pricing.computedTotal)} (${usd(pricing.rate)} x ${pricing.safeDays} days x ${tentMultiplier}x ${quote.tent})`
      : 'Priced in reply'

    const payload = {
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `Quote Request: ${packageLabel(ctx)} — ${quote.name.trim()}`,
      from_name: company.name,
      replyto: quote.email.trim(),
      botcheck: honeypot,
      name: quote.name.trim(),
      email: quote.email.trim(),
      'country-code': dialCode,
      whatsapp: quote.whatsapp.trim(),
      country: quote.country.trim(),
      package: packageLabel(ctx),
      style: activeStyle,
      'start-date': quote.startDate,
      'flexible-dates': quote.flexible ? 'Yes' : 'No',
      days: String(quote.days),
      adults: String(quote.adults),
      children: String(quote.children),
      'children-ages': quote.children ? quote.childAges.trim() : 'N/A',
      accommodation: quote.tent,
      'add-ons': addOnNames(quote.addOns).join(', ') || 'None',
      parks: ctx.isCustom ? parkNames(quote.parks).join(', ') || 'None' : 'Package route',
      flight: quote.flight.trim() || 'N/A',
      estimate: estimateText,
      notes: quote.notes.trim() || 'None',
    }

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json().catch(() => null)
      setStatus(res.ok && data?.success ? 'sent' : 'error')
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
                    <option value={CUSTOM_PACKAGE}>Custom trip</option>
                    {packages.map((p) => {
                      const floorRate = Math.max(p.rate ?? BUDGET_FLOOR_DAILY_RATE, BUDGET_FLOOR_DAILY_RATE)
                      return (
                        <option key={p.id} value={p.id}>
                          {p.name}, {plural(p.days, 'day')}, {usd(floorRate)}/day
                        </option>
                      )
                    })}
                  </select>
                </Field>
                <div role="group" aria-labelledby="style-label">
                  <div id="style-label" className="mb-3 font-semibold">
                    Safari style
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {styles.map((s) => (
                      <button key={s} type="button" className="pill" aria-pressed={activeStyle === s} onClick={() => handleStyleClick(s as SafariStyle)}>
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid gap-6 md:grid-cols-2 md:items-end">
                  <Field error={errors.startDate} id="q-startDate" label="Start date">
                    <input type="date" min={today()} {...bind('startDate')} />
                  </Field>
                  <Switch checked={quote.flexible} label="My dates are flexible" onChange={(v) => set('flexible', v)} />
                </div>
                <Counter
                  label="Days"
                  hint={pkg ? `Usual length: ${pkg.days}` : 'Pick a package to see its usual length'}
                  value={quote.days}
                  min={LIMITS.days[0]}
                  max={LIMITS.days[1]}
                  onChange={(n) => set('days', n)}
                />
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
                        {customParks.map((p) => {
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
                  <Counter label="Adults" max={LIMITS.adults[1]} min={LIMITS.adults[0]} onChange={(n) => set('adults', n)} value={quote.adults} />
                  <Counter hint="Under 16" label="Children" max={LIMITS.children[1]} min={LIMITS.children[0]} onChange={(n) => set('children', n)} value={quote.children} />
                </div>
                <AnimatePresence initial={false}>
                  {quote.children > 0 && (
                    <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                      <Field error={errors.childAges} id="q-childAges" label="Children’s ages">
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
                        <Icon
                          aria-hidden="true"
                          className={`flex-none transition-colors ${on ? 'text-teal' : 'text-mute'}`}
                          size={24}
                          strokeWidth={1.6}
                        />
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
                  <Field error={errors.name} id="q-name" label="Full name">
                    <input type="text" autoComplete="name" {...bind('name')} />
                  </Field>
                  <Field error={errors.email} id="q-email" label="Email">
                    <input type="email" autoComplete="email" {...bind('email')} />
                  </Field>
                  <Field error={errors.country} id="q-country" label="Country of residence">
                    <select
                      id="q-country"
                      className="field"
                      value={quote.country}
                      aria-invalid={errors.country ? true : undefined}
                      aria-describedby={errors.country ? 'q-country-error' : undefined}
                      onChange={(e) => handleCountryChange(e.target.value)}
                    >
                      <option value="">Select your country</option>
                      {COUNTRIES.map((c) => (
                        <option key={c.name} value={c.name}>
                          {c.name} ({c.dial})
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field error={errors.whatsapp} id="q-whatsapp" label="WhatsApp number">
                    <div className="flex gap-2">
                      <select
                        aria-label="Country calling code"
                        className="field w-32 flex-none"
                        value={dialCode}
                        onChange={(e) => syncWhatsApp(e.target.value, whatsappLocal)}
                      >
                        {COUNTRIES.map((c) => (
                          <option key={`${c.code}-${c.name}`} value={c.dial}>
                            {c.code} {c.dial}
                          </option>
                        ))}
                      </select>
                      <input
                        id="q-whatsapp"
                        type="tel"
                        autoComplete="tel-national"
                        placeholder="755 745 250"
                        className="field min-w-0 flex-1"
                        value={whatsappLocal}
                        aria-invalid={errors.whatsapp ? true : undefined}
                        aria-describedby={errors.whatsapp ? 'q-whatsapp-error' : undefined}
                        onChange={(e) => syncWhatsApp(dialCode, e.target.value)}
                      />
                    </div>
                  </Field>
                </div>
                <Field id="q-notes" label="Notes" optional>
                  <textarea rows={4} placeholder="Dietary needs, photography gear, lodge preferences" {...bind('notes')} />
                </Field>
              </Panel>
            </div>

            <aside aria-label="Live estimate" className="lg:sticky lg:top-24">
              <div className="rounded-2xl border border-teal/35 bg-obsidian/80 p-6 shadow-[0_30px_90px_-40px_rgb(0_245_160/0.6)] backdrop-blur-xl">
                <div className="flex items-center gap-3 text-sm font-semibold text-teal">
                  <span className="pulse-dot" aria-hidden="true" />
                  Live estimate
                </div>
                <p className="mt-4 font-display text-xl leading-tight font-semibold tracking-tight">{packageLabel(ctx)}</p>
                <p className="mt-1 text-sm text-mute">{activeStyle}</p>

                <div className="mt-6 overflow-hidden font-mono text-5xl font-bold tracking-tighter tabular-nums text-amber" aria-live="polite" aria-atomic="true">
                  <motion.span
                    key={pricing ? `${pricing.computedTotal}-${activeStyle}-${quote.tent}` : 'none'}
                    initial={{ y: 18, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="block"
                  >
                    {pricing ? usd(pricing.computedTotal) : '--'}
                  </motion.span>
                </div>
                <p className="mt-2 font-mono text-[0.82rem] text-ink/90">
                  {pricing
                    ? `${usd(pricing.rate)}/day × ${pricing.safeDays}d · ${tentMultiplier}× ${quote.tent}`
                    : 'No package selected'}
                </p>

                <dl className="mt-6 border-t border-white/12 pt-2 text-sm">
                  {rows.map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 border-b border-white/8 py-2.5">
                      <dt className="text-mute">{k}</dt>
                      <dd className="text-right font-mono text-[0.82rem]">{v}</dd>
                    </div>
                  ))}
                </dl>

                <button type="submit" disabled={status === 'sending'} className="btn btn-primary mt-6 w-full px-3! disabled:opacity-70">
                  {status === 'sending' ? (
                    <>
                      <LoaderCircle className="animate-spin" size={18} /> Sending
                    </>
                  ) : (
                    <span>
                      Request booking · <span className="font-mono">{pricing ? usd(pricing.computedTotal) : '$0'}</span>
                    </span>
                  )}
                </button>
                <a href={whatsappLink(quoteMessage(ctx))} target="_blank" rel="noreferrer" className="btn btn-ghost mt-3 w-full">
                  <WhatsAppIcon /> Send via WhatsApp
                </a>
                {Object.keys(errors).length > 0 && (
                  <p role="alert" className="mt-4 text-sm font-medium text-[#ff9d80]">
                    {plural(Object.keys(errors).length, 'field needs', 'fields need')} attention before this can be sent.
                  </p>
                )}
                {status === 'error' && (
                  <p role="alert" className="mt-4 flex gap-2 text-sm font-medium text-[#ff9d80]">
                    <TriangleAlert className="mt-0.5 flex-none" size={17} />
                    <span>
                      That did not send. Use WhatsApp above, or email{' '}
                      <a className="underline" href={`mailto:${company.email}`}>
                        {company.email}
                      </a>
                      . Your details are still here.
                    </span>
                  </p>
                )}
                <p className="mt-5 text-sm leading-relaxed text-mute">
                  {RATES_ARE_DRAFT ? 'Based on draft guide rates. ' : ''}No payment is taken here. Child rates and add-ons are confirmed in our reply.
                </p>
              </div>
            </aside>
          </form>
        )}
      </div>
    </section>
  )
}
