import SeoHead from '../../components/seo/SeoHead'
import { ArticleStructuredData } from '../../components/seo/StructuredData'
import ContentPage, { ContentSection } from '../../components/layout/ContentPage'
import { seoPages } from '../../data/seoPages'

export default function GitHubIntegration() {
  const seo = seoPages.githubIntegration

  return (
    <>
      <SeoHead title={seo.title} description={seo.description} path={seo.path} />
      <ArticleStructuredData title={seo.title} description={seo.description} path={seo.path} />
      <ContentPage
        eyebrow="Integration"
        title="GitHub bug reporting integration"
        lead="Trakr connects your feedback workflow to GitHub by linking repositories to projects — so triaged bug reports stay tied to the code your team ships."
      >
        <ContentSection title="Available today">
          <p>
            Link GitHub repos to Trakr projects on all plans. The Free plan supports one linked
            repo; Pro and Power support multiple repos per project. Unlimited GitHub PR creation is
            available on Pro and Power plans.
          </p>
        </ContentSection>

        <ContentSection title="How it fits your workflow">
          <p>
            Users submit contextual feedback with screen recordings and technical details inside
            your app. Your team triages in the Trakr dashboard, then routes resolved items through
            your existing development process with GitHub context attached.
          </p>
        </ContentSection>

        <ContentSection title="More integrations coming">
          <p>
            Jira and Linear integrations are on our roadmap. GitHub linking is available now — see
            our getting started guide to set up your first project.
          </p>
        </ContentSection>
      </ContentPage>
    </>
  )
}
