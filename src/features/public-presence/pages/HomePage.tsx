import { AboutSection, ApproachSection, GoalsSection, ServicesSection } from '../components/LearningSections'
import { AvailabilitySection, ContactSection, FaqSection } from '../components/ScheduleAndFaq'
import { HeroSection } from '../components/HeroSection'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'

export function HomePage() {
  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <SiteHeader />
      <main id="contenido">
        <HeroSection />
        <ApproachSection />
        <ServicesSection />
        <GoalsSection />
        <AboutSection />
        <AvailabilitySection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
