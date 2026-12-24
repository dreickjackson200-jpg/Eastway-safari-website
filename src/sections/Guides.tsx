import { Backpack, CalendarDays, FileCheck, MountainSnow } from 'lucide-react'
import { Reveal, SectionHead } from '../components/ui'
import { guides } from '../data/content'

const icons: Record<string, typeof Backpack> = { when: CalendarDays, kilimanjaro: MountainSnow, pack: Backpack, paperwork: FileCheck }

export default function Guides() {
  return (
    <section id="guides" className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:pb-32">
      <SectionHead title="Planning guides">What people ask us before they book flights.</SectionHead>
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {guides.map((g, n) => {
          const Icon = icons[g.id]
          return (
            <Reveal key={g.id} delay={(n % 2) * 0.08} className="flex">
              <article className="glass lift relative w-full overflow-hidden rounded-2xl p-6 sm:p-8">
                <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-[2px] ${n % 3 === 0 ? 'bg-teal shadow-[0_0_24px_3px_rgb(0_245_160/0.55)]' : 'bg-lava shadow-[0_0_24px_3px_rgb(255_107_0/0.55)]'}`} />
                <header className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl leading-tight">{g.title}</h3>
                    <p className="mt-2 font-mono text-xs text-teal">{g.metric}</p>
                  </div>
                  <Icon size={26} strokeWidth={1.5} className="flex-none text-mute" aria-hidden="true" />
                </header>
                <dl className="mt-6">
                  {g.points.map(([term, text]) => (
                    <div key={term} className="grid gap-x-6 gap-y-1 border-t border-white/10 py-3.5 sm:grid-cols-[10.5rem_1fr]">
                      <dt className="font-semibold">{term}</dt>
                      <dd className="text-mute">{text}</dd>
                    </div>
                  ))}
                </dl>
                {g.note && <p className="border-t border-white/10 pt-4 text-[0.95rem] text-ink">{g.note}</p>}
              </article>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
