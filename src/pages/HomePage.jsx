import { HomeStructuredData } from '../components/seo/StructuredData'
import AgencyHero from '../components/sections/AgencyHero'
import FeaturedWork from '../components/sections/FeaturedWork'
import CTASlim from '../components/sections/CTASlim'
import TrustedBy from '../components/sections/TrustedBy'
import AgencyServices from '../components/sections/AgencyServices'
import StudioManifesto from '../components/sections/StudioManifesto'
import Testimonials from '../components/sections/Testimonials'
import GlitchStatement from '../components/sections/GlitchStatement'
import AgencyJournal from '../components/sections/AgencyJournal'
import FAQ from '../components/sections/FAQ'
import AgencyContact from '../components/sections/AgencyContact'

export default function HomePage() {
  return (
    <>
      <HomeStructuredData />
      <main className="studio-shell">
        <AgencyHero />
        <FeaturedWork />
        <CTASlim />
        <TrustedBy />
        <AgencyServices />
        <StudioManifesto />
        <Testimonials />
        <GlitchStatement />
        <AgencyJournal />
        <FAQ />
        <AgencyContact />
      </main>
    </>
  )
}
