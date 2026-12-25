import { Mail, MapPin, Phone } from 'lucide-react'
import { LogoFull } from '../components/Logo'
import { TrustBadges } from '../components/TrustBadges'
import { WhatsAppIcon } from '../components/ui'
import { company } from '../data/content'
import { whatsappLink } from '../lib/quote'

export default function Footer() {
  const link =
    'inline-flex min-h-11 items-center gap-2.5 text-sm font-medium transition-colors hover:text-teal sm:gap-3 sm:text-lg'

  return (
    <footer id="footer" className="relative border-t border-white/10 bg-obsidian">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:gap-12 sm:px-8 sm:py-16 md:grid-cols-[auto_1fr] md:items-center md:gap-20 lg:py-20">
        <div className="ew-logo-wrap">
          <LogoFull className="w-40 sm:w-60" />
        </div>
        <div className="min-w-0">
          <p className="max-w-lg text-sm leading-relaxed text-mute sm:text-lg">
            {company.about}
          </p>
          <address className="mt-4 flex flex-col gap-x-10 gap-y-1 not-italic sm:mt-6 sm:flex-row sm:flex-wrap sm:gap-y-2">
            <a href={`mailto:${company.email}`} className={`${link} break-all sm:break-normal`}>
              <Mail size={16} className="shrink-0 text-teal sm:h-[18px] sm:w-[18px]" />
              {company.email}
            </a>
            <a href={company.phoneHref} className={link}>
              <Phone size={16} className="shrink-0 text-teal sm:h-[18px] sm:w-[18px]" />
              {company.phone}
            </a>
            <a href={whatsappLink()} target="_blank" rel="noreferrer" className={link}>
              <span className="shrink-0 text-teal">
                <WhatsAppIcon />
              </span>
              WhatsApp
            </a>
            <span className="inline-flex min-h-11 items-center gap-2.5 text-sm text-mute sm:gap-3 sm:text-lg">
              <MapPin size={16} className="shrink-0 text-teal sm:h-[18px] sm:w-[18px]" />
              Arusha, Tanzania
            </span>
          </address>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-3 border-t border-white/10 px-5 py-5 text-xs text-mute sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-8 sm:py-6 sm:text-sm">
        <p>© {new Date().getFullYear()} {company.name}</p>
        <TrustBadges compact />
      </div>
    </footer>
  )
}
