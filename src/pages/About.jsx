import SeoHead from '../components/seo/SeoHead'
import { ArticleStructuredData } from '../components/seo/StructuredData'
import ContentPage, { ContentSection } from '../components/layout/ContentPage'
import { seoPages } from '../data/seoPages'
import { BRAND, CONTACT } from '../config/site'

export default function About() {
  const seo = seoPages.about

  return (
    <>
      <SeoHead title={seo.title} description={seo.description} path={seo.path} />
      <ArticleStructuredData title={seo.title} description={seo.description} path={seo.path} />
      <ContentPage
        eyebrow="Company"
        title={`About ${BRAND.company}`}
        lead={`${BRAND.company} builds ${BRAND.name} — a contextual feedback platform that helps product teams capture, triage, and resolve user feedback without leaving their app.`}
      >
        <ContentSection title="Our mission">
          <p>
            Feedback should not live in scattered emails, Slack threads, or vague tickets. Trakr gives
            users a way to report issues with screen recordings and full technical context, and
            gives teams an AI-powered workspace to act on that feedback quickly.
          </p>
        </ContentSection>

        <ContentSection title="What we build">
          <p>
            Trakr is an embeddable in-app feedback widget paired with a dashboard for triage,
            assignment, and resolution. It includes crash reporting, GitHub integration, and
            built-in Kanban-style issue tracking — designed for startups, product teams, QA, and
            agencies shipping web applications.
          </p>
        </ContentSection>

        <ContentSection title="Where we are">
          <p>
            We are proudly building from India, for the world. Trakr Labs is governed under the laws
            of India, with a privacy-first approach including a Data Processing Agreement available
            at signup.
          </p>
        </ContentSection>

        <ContentSection title="Contact">
          <p>
            Privacy inquiries:{' '}
            <a href={`mailto:${CONTACT.privacy}`} className="font-medium text-brand-600 hover:underline">
              {CONTACT.privacy}
            </a>
          </p>
          <p>
            Legal inquiries:{' '}
            <a href={`mailto:${CONTACT.legal}`} className="font-medium text-brand-600 hover:underline">
              {CONTACT.legal}
            </a>
          </p>
        </ContentSection>
      </ContentPage>
    </>
  )
}
