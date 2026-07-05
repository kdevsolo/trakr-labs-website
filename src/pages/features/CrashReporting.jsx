import SeoHead from '../../components/seo/SeoHead'
import { ArticleStructuredData } from '../../components/seo/StructuredData'
import ContentPage, { ContentSection } from '../../components/layout/ContentPage'
import { seoPages } from '../../data/seoPages'

export default function CrashReporting() {
  const seo = seoPages.crashReporting

  return (
    <>
      <SeoHead title={seo.title} description={seo.description} path={seo.path} />
      <ArticleStructuredData title={seo.title} description={seo.description} path={seo.path} />
      <ContentPage
        eyebrow="Feature"
        title="Web app crash reporting built in"
        lead="Trakr is a contextual feedback platform that also captures automatic crash events for web applications — paired with user-submitted feedback in one dashboard."
      >
        <ContentSection title="Crash reporting on the Free plan">
          <p>
            Trakr includes auto crash reporting on the Free plan with up to 100 crash events per
            month, alongside unlimited feedback submissions. This makes Trakr a practical starting
            point for startups that need both user feedback and error monitoring.
          </p>
        </ContentSection>

        <ContentSection title="Unlimited on Pro">
          <p>
            Pro organizations get unlimited crash event reporting, unlimited projects, and team roles
            — suitable for growing SaaS teams that need scale without adding a separate crash tool.
          </p>
        </ContentSection>

        <ContentSection title="Unified context">
          <p>
            Crash events appear next to screen recordings and screenshot reports, giving your team a
            single view of product issues rather than fragmented tools.
          </p>
        </ContentSection>
      </ContentPage>
    </>
  )
}
