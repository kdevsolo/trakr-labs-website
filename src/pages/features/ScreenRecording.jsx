import SeoHead from '../../components/seo/SeoHead'
import { ArticleStructuredData } from '../../components/seo/StructuredData'
import ContentPage, { ContentSection } from '../../components/layout/ContentPage'
import { seoPages } from '../../data/seoPages'

export default function ScreenRecording() {
  const seo = seoPages.screenRecording

  return (
    <>
      <SeoHead title={seo.title} description={seo.description} path={seo.path} />
      <ArticleStructuredData title={seo.title} description={seo.description} path={seo.path} />
      <ContentPage
        eyebrow="Feature"
        title="In-app screen recording for bug reports"
        lead="Trakr is a contextual feedback tool that lets users record their screen directly inside your web app — no browser extension required. Teams get reproducible bug reports with full visual context."
      >
        <ContentSection title="Why in-app screen recording matters">
          <p>
            Traditional bug reports often say &quot;it broke&quot; without showing what happened.
            Trakr captures screen recordings at the moment of the issue, alongside console logs,
            network calls, and device information — so engineering and QA can reproduce problems
            faster.
          </p>
        </ContentSection>

        <ContentSection title="How it works">
          <p>
            Add the Trakr widget with a single script tag. Users click the feedback button, record
            their screen, and submit — all without leaving your product. Recordings route to your
            Trakr dashboard for triage and assignment.
          </p>
        </ContentSection>

        <ContentSection title="Who it is for">
          <p>
            Product teams, engineering and QA, agencies collecting client feedback, and startups
            that need clear bug reports without a heavy support stack.
          </p>
        </ContentSection>
      </ContentPage>
    </>
  )
}
