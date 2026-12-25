import type { CSSProperties } from 'react'
import { ArrowRight, Car, LifeBuoy, MountainSnow, PlaneLanding, ShieldCheck, Sunrise } from 'lucide-react'
import BackgroundVideo from '../components/BackgroundVideo'
import { LogoFull } from '../components/Logo'
import { WhatsAppIcon } from '../components/ui'
import { company, offerings } from '../data/content'
import { whatsappLink } from '../lib/quote'

const icons = [Car, Sunrise, MountainSnow, PlaneLanding, ShieldCheck, LifeBuoy]
const riseStyle = (n: number): CSSProperties => ({ '--i': n } as CSSProperties)

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-svh flex-col justify-end overflow-hidden">
      <BackgroundVideo name="ngorongoro-elephants" position="55% 60%" eager />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(120%_90%_at_75%_35%,transparent_20%,rgb(5_10_9/0.72)_85%),linear-gradient(90deg,rgb(5_10_9/0.85)_0%,rgb(5_10_9/0.45)_48%,transparent_80%),linear-gradient(0deg,#050a09_2%,rgb(5_10_9/0.55)_34%,transparent_62%,rgb(5_10_9/0.6)_100%)]"
      />
      <div aria-hidden="true" className="scanlines absolute inset-0" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pt-28 pb-6 sm:px-8 sm:pb-8">
        <p
          style={riseStyle(0)}
          className="rise glass-deep inline-flex items-center gap-3 rounded-full px-4 py-2.5 font-mono text-[0.7rem] font-medium tracking-[0.08em] shadow-[0_0_32px_-8px_rgb(0_245_160/0.55)] sm:text-xs"
        >
          <span className="pulse-dot" aria-hidden="true" />
          ARUSHA, TANZANIA · LOCALLY OPERATED
        </p>

        <div style={riseStyle(1)} className="rise mt-6">
          <LogoFull className="mb-3 h-9 w-auto text-ew-ink" />
          <h1 className="text-[clamp(2.7rem,7.6vw,6.5rem)] leading-[0.95] font-bold text-ew-ink md:whitespace-nowrap">
            <span className="text-ew-sun">Safaris</span> by <br />
            East<span className="text-ew-sun">way</span> Adventures
          </h1>
        </div>

        <p
          style={riseStyle(2)}
          className="rise mt-5 font-mono text-sm font-semibold tracking-[0.12em] text-ew-sun uppercase"
        >
          {company.catchphrase}
        </p>
        <p style={riseStyle(2)} className="rise mt-4 max-w-xl text-base leading-relaxed text-pretty text-ink/90 sm:text-lg">
          {company.intro}
        </p>
        <p style={riseStyle(2)} className="rise mt-3 max-w-xl text-sm leading-relaxed text-mute">
          {company.lovedIt}
        </p>

        <div style={riseStyle(3)} className="rise mt-8 grid grid-cols-2 gap-3 sm:flex">
          <a href="#packages" className="btn btn-primary col-span-2">
            Explore Packages
            <ArrowRight size={18} className="btn-arrow" />
          </a>
          <a href="#quote" className="btn btn-light px-3! sm:px-6!">
            Build a Quote
          </a>
          <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn btn-ghost px-3! sm:px-6!">
            <WhatsAppIcon />
            WhatsApp Us
          </a>
        </div>

        <ul
          style={riseStyle(4)}
          className="rise glass-deep mt-8 grid grid-cols-2 rounded-2xl px-2 py-2 sm:grid-cols-3 lg:mt-12 lg:grid-cols-6 lg:py-0"
        >
          {offerings.map((name, n) => {
            const Icon = icons[n]
            return (
              <li
                key={name}
                className="flex items-center gap-2.5 px-2.5 py-2 text-[0.8rem] font-semibold lg:border-l lg:border-white/12 lg:px-4 lg:py-5 lg:text-sm lg:first:border-0"
              >
                <Icon size={18} strokeWidth={1.7} className="flex-none text-teal" aria-hidden="true" />
                {name}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
