import { Hero } from '@/components/invitation/hero'
import { CoupleSection } from '@/components/invitation/couple-section'
import { EventDetails } from '@/components/invitation/event-details'
import { Countdown } from '@/components/invitation/countdown'
import { VenueSection } from '@/components/invitation/venue-section'
import { BlessingFooter } from '@/components/invitation/blessing-footer'
import { MusicPlayer } from '@/components/invitation/music-player'

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <MusicPlayer />
      <Hero />
      <CoupleSection />
      <EventDetails />
      <Countdown />
      <VenueSection />
      <BlessingFooter />
    </main>
  )
}
