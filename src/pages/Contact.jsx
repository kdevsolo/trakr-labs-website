import { ArticleStructuredData } from '../components/seo/StructuredData'
import ContentPage, { ContentSection } from '../components/layout/ContentPage'
import { seoPages } from '../data/seoPages'
import { CONTACT } from '../config/site'

export default function Contact() {
  const seo = seoPages.contact

  return (
    <>
      <ArticleStructuredData title={seo.title} description={seo.description} path={seo.path} />
      <ContentPage
        eyebrow="Contact"
        title={seo.heading}
        lead="Share your AI initiative and we will recommend a delivery path with scope, timeline, and team structure."
      >
        <ContentSection title="Start a conversation">
          <p>
            Email us at{' '}
            <a href={`mailto:${CONTACT.hello}`} className="font-medium text-brand-600 hover:underline">
              {CONTACT.hello}
            </a>{' '}
            with your project context, technical constraints, and timeline.
          </p>
          <p>
            We typically respond within 24 hours with next steps, and schedule a discovery call for
            deeper alignment.
          </p>
        </ContentSection>
      </ContentPage>
    </>
  )
}
