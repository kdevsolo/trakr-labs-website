import SeoHead from '../components/seo/SeoHead'
import { ArticleStructuredData } from '../components/seo/StructuredData'
import { seoPages } from '../data/seoPages'
import Pricing from '../components/sections/Pricing'
import FAQ from '../components/sections/FAQ'

export default function PricingPage() {
  const seo = seoPages.pricing

  return (
    <>
      <SeoHead title={seo.title} description={seo.description} path={seo.path} />
      <ArticleStructuredData title={seo.title} description={seo.description} path={seo.path} />
      <main>
        <section className="px-4 pt-32 pb-8 text-center">
          <p className="text-xs font-semibold tracking-wide text-brand-600 uppercase">Pricing</p>
          <h1 className="font-display mx-auto mt-3 max-w-2xl text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Simple pricing for teams of every size
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-gray-600">
            Start free with crash reporting and unlimited feedback submissions. Upgrade to Pro when
            you need scale, roles, and org-wide AI insights.
          </p>
        </section>
        <Pricing />
        <FAQ />
      </main>
    </>
  )
}
