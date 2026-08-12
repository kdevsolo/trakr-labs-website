import { ArticleStructuredData } from '../components/seo/StructuredData'
import ContentPage, { ContentSection } from '../components/layout/ContentPage'
import { seoPages } from '../data/seoPages'
import { BRAND, CONTACT } from '../config/site'

export default function About() {
  const seo = seoPages.about

  return (
    <>
      <ArticleStructuredData title={seo.title} description={seo.description} path={seo.path} />
      <ContentPage
        eyebrow="Agency"
        title={seo.heading}
        lead={`${BRAND.company} is an AI-native software development agency that partners with teams to design and ship reliable AI products.`}
      >
        <ContentSection title="Our mission">
          <p>
            AI should create practical outcomes, not experimental noise. We help product teams
            identify the highest-value AI opportunities and convert them into software that
            customers can trust in real workflows.
          </p>
        </ContentSection>

        <ContentSection title="What we deliver">
          <p>
            Our agency delivers AI-native web products, internal copilots, RAG systems, and
            workflow automation. Each engagement combines product design, engineering execution,
            and LLMOps practices for quality, observability, and scale.
          </p>
        </ContentSection>

        <ContentSection title="Where we are">
          <p>
            We are proudly building from India for global teams. We collaborate remotely across
            time zones and structure delivery around transparent milestones and weekly demos.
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
