import { ArticleStructuredData } from '../components/seo/StructuredData'
import ContentPage, { ContentSection } from '../components/layout/ContentPage'
import { seoPages } from '../data/seoPages'
import { agencyCaseStudies } from '../data/agencyCaseStudies'

export default function CaseStudies() {
  const seo = seoPages.caseStudies

  return (
    <>
      <ArticleStructuredData title={seo.title} description={seo.description} path={seo.path} />
      <ContentPage
        eyebrow="Case Studies"
        title={seo.heading}
        lead="Real products we have designed and built, from strategy through production launch."
      >
        <ContentSection title="Selected work">
          <div className="space-y-6">
            {agencyCaseStudies.map((caseStudy) => (
              <article key={caseStudy.company} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <p className="text-xs font-semibold tracking-wide text-brand-300 uppercase">{caseStudy.domain}</p>
                <h3 className="font-display mt-2 text-xl font-semibold text-zinc-100">{caseStudy.company}</h3>
                <p className="mt-1 text-xs text-zinc-500">Client · {caseStudy.client}</p>
                <p className="mt-3">
                  <span className="font-medium text-zinc-100">Challenge:</span> {caseStudy.challenge}
                </p>
                <p className="mt-2">
                  <span className="font-medium text-zinc-100">Solution:</span> {caseStudy.solution}
                </p>
                <ul className="mt-4 space-y-1 text-sm text-zinc-300">
                  {caseStudy.impact.map((metric) => (
                    <li key={metric}>• {metric}</li>
                  ))}
                </ul>
                <a
                  href={caseStudy.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-300 hover:underline"
                >
                  Visit live site →
                </a>
              </article>
            ))}
          </div>
        </ContentSection>
      </ContentPage>
    </>
  )
}
