import { HomeStructuredData } from '../components/seo/StructuredData'
import Hero from '../components/sections/Hero'
import Marquee from '../components/sections/Marquee'
import Features from '../components/sections/Features'
import UseCases from '../components/sections/UseCases'
import DashboardPreview from '../components/sections/DashboardPreview'
import Insights from '../components/sections/Insights'
import WidgetPreview from '../components/sections/WidgetPreview'
import HowItWorks from '../components/sections/HowItWorks'
import FreePlanPromo from '../components/sections/FreePlanPromo'
import Security from '../components/sections/Security'
import CTA from '../components/sections/CTA'
import FAQ from '../components/sections/FAQ'
import Creator from '../components/sections/Creator'

export default function HomePage() {
  return (
    <>
      <HomeStructuredData />
      <main>
        <Hero />
        <FreePlanPromo />
        <Marquee />
        <Features />
        <UseCases />
        <DashboardPreview />
        <Insights />
        <WidgetPreview />
        <HowItWorks />
        <Security />
        <CTA />
        <FAQ />
        <Creator />
      </main>
    </>
  )
}
