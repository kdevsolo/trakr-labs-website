import { ArticleStructuredData } from '../components/seo/StructuredData'
import ContentPage, { ContentSection } from '../components/layout/ContentPage'
import { seoPages } from '../data/seoPages'
import { agencyServices } from '../data/agencyServices'
import { agencyEngagementModels } from '../data/agencyEngagementModels'

export default function Services() {
  const seo = seoPages.services

  return (
    <>
      <ArticleStructuredData title={seo.title} description={seo.description} path={seo.path} />
      <ContentPage
        eyebrow="Services"
        title={seo.heading}
        lead="We combine strategy, product design, and engineering to deliver AI systems that are measurable, maintainable, and production-ready."
      >
        <ContentSection title="Core services">
          <div className="space-y-4">
            {agencyServices.map((service) => (
              <div key={service.title}>
                <h3 className="font-semibold text-gray-900">{service.title}</h3>
                <p>{service.summary}</p>
              </div>
            ))}
          </div>
        </ContentSection>

        <ContentSection title="How we engage">
          <div className="space-y-4">
            {agencyEngagementModels.map((model) => (
              <div key={model.name}>
                <h3 className="font-semibold text-gray-900">
                  {model.name} <span className="font-normal text-gray-500">({model.duration})</span>
                </h3>
                <p>{model.fit}</p>
              </div>
            ))}
          </div>
        </ContentSection>
      </ContentPage>
    </>
  )
}
