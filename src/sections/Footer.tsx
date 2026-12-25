import { Mail, MapPin, Phone } from 'lucide-react'
import { LogoFull } from '../components/Logo'
import { TrustBadges } from '../components/TrustBadges'
import { WhatsAppIcon } from '../components/ui'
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
      <div className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-white/10 px-5 py-6 text-sm text-mute sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p>© {new Date().getFullYear()} {company.name}</p>
        <TrustBadges />
      </div>
    </footer>
  )
}
