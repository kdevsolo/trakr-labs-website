import { Link } from 'react-router-dom'
import SeoHead from '../../components/seo/SeoHead'
import { ArticleStructuredData } from '../../components/seo/StructuredData'
import ContentPage, { ContentSection } from '../../components/layout/ContentPage'
import { seoPages } from '../../data/seoPages'

export default function TrakrVsMarkerio() {
  const seo = seoPages.vsMarkerio

  return (
    <>
      <SeoHead title={seo.title} description={seo.description} path={seo.path} />
      <ArticleStructuredData title={seo.title} description={seo.description} path={seo.path} />
      <ContentPage
        eyebrow="Compare"
        title="Trakr vs Marker.io"
        lead="Both Trakr and Marker.io offer in-app feedback and bug reporting with screen capture. Here is how they compare for SaaS teams evaluating contextual feedback tools."
        cta={false}
      >
        <ContentSection title="Overview">
          <p>
            <strong>Trakr</strong> is a contextual feedback platform with in-app screen recording,
            AI triage, built-in crash reporting, and Kanban-style issue tracking — with a free tier
            that includes unlimited feedback submissions.
          </p>
          <p>
            <strong>Marker.io</strong> is an established visual feedback and bug reporting tool
            focused on website and web app annotation, popular with agencies and QA teams.
          </p>
        </ContentSection>

        <ContentSection title="Key differences">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong>Crash reporting:</strong> Trakr includes automatic crash event capture on the
              Free plan (100 events/mo). Marker.io focuses on user-submitted visual feedback.
            </li>
            <li>
              <strong>AI triage:</strong> Trakr includes AI categorization, sentiment analysis, and
              fix suggestions built into the dashboard.
            </li>
            <li>
              <strong>Pricing:</strong> Trakr offers a free plan with one project; Pro is $25/mo and
              Power is $45/mo per org. Compare Marker.io&apos;s current plans for your team size.
            </li>
            <li>
              <strong>Setup:</strong> Both use a script tag. Trakr emphasizes a 2-minute setup with
              any web stack.
            </li>
          </ul>
        </ContentSection>

        <ContentSection title="When to choose Trakr">
          <p>
            Choose Trakr if you want AI-powered triage, built-in crash reporting on a free tier,
            and an integrated Kanban workflow without adding separate tools.
          </p>
        </ContentSection>

        <ContentSection title="Learn more">
          <p>
            <Link to="/docs/getting-started" className="font-medium text-brand-600 hover:underline">
              Getting started guide
            </Link>
            {' · '}
            <Link to="/pricing" className="font-medium text-brand-600 hover:underline">
              Trakr pricing
            </Link>
          </p>
        </ContentSection>
      </ContentPage>
    </>
  )
}
