import SeoHead from '../../components/seo/SeoHead'
import { ArticleStructuredData } from '../../components/seo/StructuredData'
import ContentPage, { ContentSection } from '../../components/layout/ContentPage'
import { seoPages } from '../../data/seoPages'

export default function Startups() {
  const seo = seoPages.startups

  return (
    <>
      <SeoHead title={seo.title} description={seo.description} path={seo.path} />
      <ArticleStructuredData title={seo.title} description={seo.description} path={seo.path} />
      <ContentPage
        eyebrow="Use case"
        title="Bug reporting built for startups and indie hackers"
        lead="Trakr is a contextual feedback platform for startups that need to ship fast, learn from users, and keep bug reports actionable — with a generous free plan and 2-minute setup."
      >
        <ContentSection title="Why startups choose Trakr">
          <p>
            Early-stage teams cannot afford vague feedback or a stack of single-purpose tools. Trakr
            combines in-app screen recording, screenshot capture, crash reporting, and AI triage in
            one platform — starting free with one project and unlimited feedback submissions.
          </p>
        </ContentSection>

        <ContentSection title="Fast setup, any stack">
          <p>
            Drop a single script tag into your app. Trakr works with React, Vue, Next.js, and plain
            HTML. No complex SDK integration or framework lock-in.
          </p>
        </ContentSection>

        <ContentSection title="Grow into Pro or Power when ready">
          <p>
            When your team expands, Pro at $25/mo per organization adds unlimited projects, team
            roles, custom widget branding, and org-wide AI insights. Power at $45/mo adds 300 AI
            fix suggestions per month for high-volume teams.
          </p>
        </ContentSection>
      </ContentPage>
    </>
  )
}
