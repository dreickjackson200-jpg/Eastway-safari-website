import { Mail, MapPin, Phone } from 'lucide-react'
import { LogoFull } from '../components/Logo'
import { WhatsAppIcon } from '../components/ui'
import credits from '../data/credits.json'
import { company } from '../data/content'
import { whatsappLink } from '../lib/quote'

export default function Footer() {
  const link = 'inline-flex min-h-11 items-center gap-3 text-lg font-medium transition-colors hover:text-teal'
  return (
    <footer id="footer" className="relative border-t border-white/10 bg-obsidian">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[auto_1fr] md:items-center md:gap-20 lg:py-20">
        <div className="ew-logo-wrap">
          <LogoFull className="w-60" />
        </div>
        <div>
          <p className="max-w-lg text-lg leading-relaxed text-mute">{company.about}</p>
          <address className="mt-6 flex flex-col gap-x-10 gap-y-2 not-italic sm:flex-row sm:flex-wrap">
            <a href={`mailto:${company.email}`} className={link}>
              <Mail size={18} className="text-teal" /> {company.email}
            </a>
            <a href={company.phoneHref} className={link}>
              <Phone size={18} className="text-teal" /> {company.phone}
            </a>
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className={link}>
              <span className="text-teal">
                <WhatsAppIcon />
              </span>
              WhatsApp
            </a>
            <span className="inline-flex min-h-11 items-center gap-3 text-lg text-mute">
              <MapPin size={18} className="text-teal" /> Arusha, Tanzania
            </span>
          </address>
        </div>
      </div>
      <div className="mx-auto max-w-7xl border-t border-white/10 px-5 py-6 text-sm text-mute sm:px-8">
        <details>
          <summary className="min-h-11 content-center hover:text-ink">Photo and video credits</summary>
          <p className="mt-2 max-w-2xl">
            Photos stamped EASTWAY are our own. The rest are free-licence stock, resized, cropped and recompressed for the web. Videos were also trimmed and looped.
          </p>
          <ul className="mt-4 grid gap-x-10 gap-y-2 pb-4 md:grid-cols-2">
            {credits.map((c) => (
              <li key={c.key} className="break-words">
                <a href={c.source} target="_blank" rel="noreferrer" className="text-ink underline decoration-white/30 underline-offset-4 hover:decoration-teal">
                  {c.title}
                </a>{' '}
                by {c.by},{' '}
                <a href={c.licenceUrl} target="_blank" rel="noreferrer" className="underline decoration-white/20 underline-offset-4 hover:text-ink">
                  {c.licence}
                </a>
              </li>
            ))}
          </ul>
        </details>
        <p className="mt-2">© {new Date().getFullYear()} {company.name}</p>
      </div>
    </footer>
  )
}
