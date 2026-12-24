import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { addOns, company, packages, parks, type AddOnId, type ParkId, type Style, type Tent } from '../data/content'

export interface Quote {
  packageId: string
  startDate: string
  flexible: boolean
  days: number
  adults: number
  children: number
  childAges: string
  tent: Tent
  addOns: AddOnId[]
  parks: ParkId[]
  flight: string
  name: string
  email: string
  whatsapp: string
  country: string
  notes: string
}

const first = packages[0]
const initial: Quote = {
  packageId: first.id,
  startDate: '',
  flexible: false,
  days: first.days,
  adults: 2,
  children: 0,
  childAges: '',
  tent: 'Double',
  addOns: [],
  parks: [],
  flight: '',
  name: '',
  email: '',
  whatsapp: '',
  country: '',
  notes: '',
}

export const LIMITS = { days: [1, 30], adults: [1, 20], children: [0, 12] } as const

function useQuoteState() {
  const [quote, setQuote] = useState<Quote>(initial)
  const pkg = packages.find((p) => p.id === quote.packageId) ?? first
  const guests = quote.adults + quote.children
  const total = pkg.rate * quote.days * guests

  const actions = useMemo(() => {
    const set = <K extends keyof Quote>(key: K, value: Quote[K]) => setQuote((q) => ({ ...q, [key]: value }))
    const selectPackage = (id: string) => {
      const next = packages.find((p) => p.id === id)
      if (next) setQuote((q) => ({ ...q, packageId: id, days: next.days }))
    }
    /** Each style has its own day rate, so picking one moves to a package of that style. */
    const selectStyle = (style: Style) =>
      setQuote((q) => {
        if (packages.find((p) => p.id === q.packageId)?.style === style) return q
        const next = packages.find((p) => p.style === style)
        return next ? { ...q, packageId: next.id, days: next.days } : q
      })
    const toggleAddOn = (id: AddOnId) =>
      setQuote((q) => ({
        ...q,
        addOns: q.addOns.includes(id) ? q.addOns.filter((a) => a !== id) : [...q.addOns, id],
      }))
    const togglePark = (id: ParkId) =>
      setQuote((q) => ({
        ...q,
        parks: q.parks.includes(id) ? q.parks.filter((p) => p !== id) : [...q.parks, id],
      }))
    return { set, selectPackage, selectStyle, toggleAddOn, togglePark, reset: () => setQuote(initial) }
  }, [])

  return { quote, pkg, guests, total, ...actions }
}

type QuoteContext = ReturnType<typeof useQuoteState>
const Ctx = createContext<QuoteContext | null>(null)

export function QuoteProvider({ children }: { children: ReactNode }) {
  return <Ctx.Provider value={useQuoteState()}>{children}</Ctx.Provider>
}

export function useQuote() {
  const value = useContext(Ctx)
  if (!value) throw new Error('useQuote must be used inside QuoteProvider')
  return value
}

export const usd = (n: number) => `$${n.toLocaleString('en-US')}`
export const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`

export const formatDate = (iso: string) =>
  iso
    ? new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    : ''

export const addOnNames = (ids: AddOnId[]) => addOns.filter((a) => ids.includes(a.id)).map((a) => a.name)
export const parkNames = (ids: ParkId[]) => parks.filter((p) => ids.includes(p.id)).map((p) => p.name)

export function whatsappLink(message = 'Hello Eastway, I would like to ask about a trip.') {
  return `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(message)}`
}

export function quoteMessage({ quote, pkg, total }: Pick<QuoteContext, 'quote' | 'pkg' | 'total'>) {
  const lines: [string, string][] = [
    ['Package', `${pkg.name} (${pkg.style})`],
    ['Custom parks', parkNames(quote.parks).join(', ')],
    ['Start date', `${formatDate(quote.startDate) || 'Not decided'}${quote.flexible ? ', flexible' : ''}`],
    ['Days', String(quote.days)],
    ['Adults', String(quote.adults)],
    ['Children under 16', quote.children ? `${quote.children}${quote.childAges ? ` (ages ${quote.childAges})` : ''}` : '0'],
    ['Room or tent', quote.tent],
    ['Add-ons', addOnNames(quote.addOns).join(', ') || 'None'],
    ['Arrival flight', quote.flight],
    ['Name', quote.name],
    ['Email', quote.email],
    ['WhatsApp', quote.whatsapp],
    ['Country', quote.country],
    ['Notes', quote.notes],
    ['Website estimate', `${usd(total)} (${usd(pkg.rate)} per guest per day, add-ons not included)`],
  ]
  return ['Hello Eastway, I would like to book a trip.', '', ...lines.filter(([, v]) => v.trim()).map(([k, v]) => `${k}: ${v}`)].join('\n')
}
