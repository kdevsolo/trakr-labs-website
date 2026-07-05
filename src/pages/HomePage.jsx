import SeoHead from '../components/seo/SeoHead'
import { HomeStructuredData } from '../components/seo/StructuredData'
import { seoPages } from '../data/seoPages'
import Hero from '../components/sections/Hero'
import Marquee from '../components/sections/Marquee'
import Features from '../components/sections/Features'
import UseCases from '../components/sections/UseCases'
import DashboardPreview from '../components/sections/DashboardPreview'
import Insights from '../components/sections/Insights'
import WidgetPreview from '../components/sections/WidgetPreview'
import HowItWorks from '../components/sections/HowItWorks'
import Pricing from '../components/sections/Pricing'
import FreePlanPromo from '../components/sections/FreePlanPromo'
import Security from '../components/sections/Security'
import CTA from '../components/sections/CTA'
import FAQ from '../components/sections/FAQ'
import Creator from '../components/sections/Creator'

export default function HomePage() {
  const seo = seoPages.home

  return (
    <>
      <SeoHead title={seo.title} description={seo.description} path={seo.path} />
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
        <Pricing />
        <Security />
        <CTA />
        <FAQ />
        <Creator />
      </main>
    </>
  )
}
