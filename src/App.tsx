import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { QuoteProvider } from './lib/quote'
import type { DestinationId } from './data/content'
import Header from './components/Header'
import StickyBar from './components/StickyBar'
import { TrustBadges } from './components/TrustBadges'
import Hero from './sections/Hero'
import Packages from './sections/Packages'
import Destinations from './sections/Destinations'
import Gallery from './sections/Gallery'
import Guides from './sections/Guides'
import Reviews from './sections/Reviews'
import QuoteConsole from './sections/QuoteConsole'
import Footer from './sections/Footer'

export default function App() {
  const [stop, setStop] = useState<DestinationId | null>(null)

  const showPackagesFor = (id: DestinationId) => {
    setStop(id)
    document.getElementById('packages')?.scrollIntoView()
  }

  return (
    <MotionConfig reducedMotion="user">
      <QuoteProvider>
        <div className="canvas" aria-hidden="true" />
        <Header />
        <main>
          <Hero />
          <Packages stop={stop} clearStop={() => setStop(null)} />
          <Destinations onPick={showPackagesFor} />
          <Gallery />
          <Guides />
          <Reviews />
          <QuoteConsole />
        </main>
        <Footer />
        <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-2">
          <TrustBadges className="justify-center" />
        </div>
        <StickyBar />
      </QuoteProvider>
    </MotionConfig>
  )
}
