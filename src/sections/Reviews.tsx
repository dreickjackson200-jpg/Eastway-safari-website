import { ExternalLink } from 'lucide-react'
import { Reveal, SectionHead } from '../components/ui'
import { company } from '../data/content'
import { MANUAL_REVIEWS, type ManualReview } from '../data/reviews'

const PREFERRED_IDS = [
  'ta-christine-2024',
  'ta-federico-2023',
  'ta-surya-2023',
  'ta-svetik-2021',
]
const MAX_DISPLAYED_REVIEWS = 4

function pickBalancedReviews(items: ManualReview[]): ManualReview[] {
  const byId = new Map(items.map((item) => [item.id, item]))
  const picked = PREFERRED_IDS.map((id) => byId.get(id)).filter(
    (item): item is ManualReview => Boolean(item)
  )

  if (picked.length === MAX_DISPLAYED_REVIEWS) return picked

  const fallback = [...items]
    .sort((a, b) => a.quote.length - b.quote.length)
    .slice(0, MAX_DISPLAYED_REVIEWS)

  return fallback
}

function formatMeta(review: ManualReview) {
  return [review.packageName, review.origin, review.tripType].filter(Boolean).join(' · ')
}

/** Hidden when there are no reviews in src/data/reviews.ts. */
export default function Reviews() {
  const visibleReviews = pickBalancedReviews(MANUAL_REVIEWS)
  if (!visibleReviews.length) return null

  return (
    <section id="reviews" className="mx-auto max-w-7xl px-5 pb-24 sm:px-8 lg:pb-32">
      <SectionHead title="What guests said">
        Verified feedback from Eastway Adventures LTD on Tripadvisor.
      </SectionHead>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
        {visibleReviews.map((review, index) => (
          <Reveal key={review.id} className="h-full">
            <figure className="glass lift relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-7">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[2px] bg-teal shadow-[0_0_24px_3px_rgb(0_245_160/0.55)]"
              />
              <div>
                <div className="mb-3 flex items-center justify-between gap-2 text-xs text-mute">
                  <span className="font-mono text-amber" aria-label={`${review.rating} out of 5 stars`}>
                    {'★'.repeat(review.rating)}
                  </span>
                  <span className="badge glass-deep font-mono text-ink/85">{review.source}</span>
                </div>
                <h3 className="text-base font-semibold text-ink">{review.title}</h3>
                <blockquote className="mt-2.5 text-lg leading-relaxed text-ink/90">
                  “{review.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-6 border-t border-white/10 pt-4 text-sm text-mute">
                <span className="block text-base font-semibold text-ink">{review.author}</span>
                <span>{formatMeta(review)}</span>
                <span className="mt-1 block font-mono text-xs text-mute/75" data-index={index}>
                  {review.date}
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>

      <a
        href={company.tripadvisorUrl}
        target="_blank"
        rel="noreferrer"
        className="btn btn-ghost mt-6"
      >
        See more reviews on Tripadvisor <ExternalLink size={16} aria-hidden="true" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </section>
  )
}