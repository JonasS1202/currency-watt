import { LanguageProvider } from './i18n/LanguageContext'
import { Navigation } from './components/Navigation'
import { HeroSection } from './components/HeroSection'
import { PriceXRaySection } from './components/PriceXRaySection'
import { RecursiveLoopSection } from './components/RecursiveLoopSection'
import { EnergyAtomsSection } from './components/EnergyAtomsSection'
import { SkepticArenaSection } from './components/SkepticArenaSection'
import { DayIn2038Section } from './components/DayIn2038Section'
import { HonestyAndFinaleSection } from './components/HonestyAndFinaleSection'

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#06080D] text-[#F5F2EB]">
        <Navigation />
        <main>
          <HeroSection />
          <PriceXRaySection />
          <RecursiveLoopSection />
          <EnergyAtomsSection />
          <SkepticArenaSection />
          <DayIn2038Section />
          <HonestyAndFinaleSection />
        </main>
      </div>
    </LanguageProvider>
  )
}
