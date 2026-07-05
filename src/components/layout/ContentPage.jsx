import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { GET_STARTED_URL } from '../../config/site'

export default function ContentPage({ eyebrow, title, lead, children, cta = true }) {
  return (
    <main className="relative px-4 py-24 pt-32">
      <div className="mx-auto max-w-3xl">
        <header className="mb-12">
          {eyebrow && (
            <p className="text-xs font-semibold tracking-wide text-brand-600 uppercase">{eyebrow}</p>
          )}
          <h1 className="font-display mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {title}
          </h1>
          {lead && <p className="mt-4 text-lg leading-relaxed text-gray-600">{lead}</p>}
        </header>

        <article className="space-y-8 text-gray-600">{children}</article>

        {cta && (
          <div className="mt-12 rounded-2xl border border-gray-200 bg-gray-50 p-6">
            <p className="font-display text-lg font-semibold text-gray-900">
              Ready to collect contextual feedback?
            </p>
            <p className="mt-2 text-sm text-gray-600">
              Start free — one project, crash reporting, and unlimited feedback submissions.
            </p>
            <a
              href={GET_STARTED_URL}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
            >
              Get started free
              <ArrowRight size={16} />
            </a>
            <p className="mt-4 text-sm text-gray-500">
              New to Trakr?{' '}
              <Link to="/docs/getting-started" className="font-medium text-brand-600 hover:underline">
                Read the getting started guide
              </Link>
            </p>
          </div>
        )}
      </div>
    </main>
  )
}

export function ContentSection({ title, children }) {
  return (
    <section>
      <h2 className="font-display mb-4 text-xl font-semibold text-gray-900">{title}</h2>
      <div className="space-y-4 leading-relaxed">{children}</div>
    </section>
  )
}
