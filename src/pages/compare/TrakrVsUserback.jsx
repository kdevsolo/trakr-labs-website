import { Link } from 'react-router-dom'
import SeoHead from '../../components/seo/SeoHead'
import { ArticleStructuredData } from '../../components/seo/StructuredData'
import ContentPage, { ContentSection } from '../../components/layout/ContentPage'
import { seoPages } from '../../data/seoPages'

export default function TrakrVsUserback() {
  const seo = seoPages.vsUserback

  return (
    <>
      <SeoHead title={seo.title} description={seo.description} path={seo.path} />
      <ArticleStructuredData title={seo.title} description={seo.description} path={seo.path} />
      <ContentPage
        eyebrow="Compare"
        title="Trakr vs Userback"
        lead="Trakr and Userback both provide in-app feedback widgets with screen capture. This comparison helps teams choose the right contextual feedback platform."
        cta={false}
      >
        <ContentSection title="Overview">
          <p>
            <strong>Trakr</strong> combines in-app feedback, screen recording, AI triage, crash
            reporting, and built-in issue tracking — starting with a free plan for solo builders and
            startups.
          </p>
          <p>
            <strong>Userback</strong> is a user feedback platform known for visual feedback,
            screen capture, and integrations with project management tools.
          </p>
        </ContentSection>

        <ContentSection title="Key differences">
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong>Crash reporting:</strong> Trakr includes automatic crash events on Free (100/mo)
              and unlimited on Pro — alongside user feedback in one dashboard.
            </li>
            <li>
              <strong>AI features:</strong> Trakr provides AI categorization, urgency detection, and
              fix suggestions as core dashboard features.
            </li>
            <li>
              <strong>Built-in PM:</strong> Trakr includes Kanban-style issue tracking without
              requiring a separate project management tool.
            </li>
            <li>
              <strong>Free tier:</strong> Trakr Free includes unlimited feedback submissions and one
              project with GitHub linking.
            </li>
          </ul>
        </ContentSection>

        <ContentSection title="When to choose Trakr">
          <p>
            Choose Trakr if you want an all-in-one feedback loop — capture, AI triage, crash
            reporting, and resolution — with a generous free plan and simple script-tag setup.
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
