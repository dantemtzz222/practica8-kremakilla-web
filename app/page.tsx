import { Essence } from '@/components/site/essence'
import { Footer } from '@/components/site/footer'
import { Hero } from '@/components/site/hero'
import { Location } from '@/components/site/location'
import { MenuSection } from '@/components/site/menu-section'
import { Navbar } from '@/components/site/navbar'
import { ReservationForm } from '@/components/site/reservation-form'

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Essence />
        <MenuSection />
        <Location />
        <ReservationForm />
      </main>
      <Footer />
    </>
  )
}
