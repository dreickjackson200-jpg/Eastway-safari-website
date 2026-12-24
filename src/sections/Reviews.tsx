import { Reveal, SectionHead } from '../components/ui'
import { reviews } from '../data/content'

/** Hidden until real reviews are added to src/data/content.ts. */
export default function Reviews() {
  if (!reviews.length) return null
  return (
    <section id="reviews" className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:pb-32">
      <SectionHead title="What guests said" />
      <div className="mt-12 gap-5 md:columns-2 lg:columns-3">
        {reviews.map((r) => (
          <Reveal key={r.name + r.trip} className="mb-5 break-inside-avoid">
            <figure className="glass lift relative overflow-hidden rounded-2xl p-7">
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-[2px] bg-teal shadow-[0_0_24px_3px_rgb(0_245_160/0.55)]" />
              <blockquote className="text-lg leading-relaxed">{r.quote}</blockquote>
              <figcaption className="mt-5 text-sm text-mute">
                <span className="block text-base font-semibold text-ink">{r.name}</span>
                {[r.trip, r.from].filter(Boolean).join(', ')}
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
