import SeoHead from '../../components/seo/SeoHead'
import { ArticleStructuredData } from '../../components/seo/StructuredData'
import ContentPage, { ContentSection } from '../../components/layout/ContentPage'
import { seoPages } from '../../data/seoPages'

export default function AiTriage() {
  const seo = seoPages.aiTriage

  return (
    <>
      <SeoHead title={seo.title} description={seo.description} path={seo.path} />
      <ArticleStructuredData title={seo.title} description={seo.description} path={seo.path} />
      <ContentPage
        eyebrow="Feature"
        title="AI-powered bug triage and feedback analysis"
        lead="Trakr is an AI bug triage tool that automatically categorizes, prioritizes, and analyzes incoming feedback so your team focuses on what matters most."
      >
        <ContentSection title="What AI triage does in Trakr">
          <p>
            When feedback arrives, Trakr&apos;s AI models help categorize reports, detect sentiment
            and urgency, and suggest fixes. This reduces manual sorting and helps product teams
            maintain a prioritized backlog without switching tools.
          </p>
        </ContentSection>

        <ContentSection title="Available on every plan">
          <p>
            The Free plan includes 5 AI fix suggestions per month. Pro includes 120 AI fix
            suggestions per month plus org-wide AI insights. Power includes 300 AI fix suggestions
            per month for teams with high feedback volume.
          </p>
        </ContentSection>

        <ContentSection title="Built into your workflow">
          <p>
            AI triage works alongside Trakr&apos;s built-in Kanban board, team assignments, and GitHub
            integration — so analyzed feedback moves straight into resolution, not another silo.
          </p>
        </ContentSection>
      </ContentPage>
    </>
  )
}
